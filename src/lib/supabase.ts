// src/lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ── Types ────────────────────────────────────────────────────

export type ResourceType = "past_question" | "lecture_note" | "assignment" | "textbook";

export interface Resource {
  id: string;
  course_id: string;
  uploader_id: string;
  title: string;
  description: string | null;
  type: ResourceType;
  year: string | null;
  semester: string | null;
  file_url: string;
  file_name: string;
  file_size: string | null;
  file_type: string | null;
  downloads: number;
  created_at: string;
  profiles?: { name: string; avatar_url: string | null } | null;
  courses?: { code: string; name: string } | null;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  level: string;
  semester: string;
  description: string | null;
  department_id: string;
  departments?: { name: string; universities?: { name: string; short: string } };
}

// ── Fetch helpers ─────────────────────────────────────────────

export async function fetchResources(courseId?: string): Promise<Resource[]> {
  let query = supabase
    .from("resources")
    .select("*, courses(code, name)")
    .order("created_at", { ascending: false });

  if (courseId) query = query.eq("course_id", courseId);

  const { data, error } = await query;
  if (error) throw error;
  return data as Resource[];
}

export async function fetchCourses(): Promise<Course[]> {
  const { data, error } = await supabase
    .from("courses")
    .select("*, departments(name, universities(name, short))")
    .order("code");
  if (error) throw error;
  return data as Course[];
}

export async function incrementDownloads(resourceId: string) {
  await supabase.rpc("increment_downloads", { resource_id: resourceId });
}

// ── Upload helper ─────────────────────────────────────────────

export interface UploadPayload {
  courseId: string;
  title: string;
  description?: string;
  type: ResourceType;
  year: string;
  semester: string;
  file: File;
  uploaderId: string;
}

export async function uploadResource(payload: UploadPayload): Promise<Resource> {
  const { courseId, title, description, type, year, semester, file, uploaderId } = payload;

  // 1. Upload file to Supabase Storage
  const ext = file.name.split(".").pop();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${uploaderId}/${Date.now()}-${safeName}`;

  const { error: storageError } = await supabase.storage
    .from("resources")
    .upload(path, file, { cacheControl: "3600", upsert: false });

  if (storageError) throw new Error("Storage error: " + storageError.message);

  // 2. Get public URL
  const { data: urlData } = supabase.storage.from("resources").getPublicUrl(path);
  const fileUrl = urlData.publicUrl;

  // 3. Format file size
  const fileSizeKB = file.size / 1024;
  const fileSize = fileSizeKB > 1024
    ? `${(fileSizeKB / 1024).toFixed(1)} MB`
    : `${Math.round(fileSizeKB)} KB`;

  // 4. Build the insert payload — log it so we can see exactly what's being sent
  const insertPayload = {
    course_id:   courseId,
    uploader_id: uploaderId,
    title,
    description: description || null,
    type,
    year,
    semester,
    file_url:  fileUrl,
    file_name: file.name,
    file_size: fileSize,
    file_type: ext || "file",
  };

  console.log("[uploadResource] inserting:", insertPayload);

  // 5. Insert WITHOUT any joins first — isolate the insert error
  const { data, error: dbError } = await supabase
    .from("resources")
    .insert(insertPayload)
    .select()   // plain select — no joins
    .single();

  if (dbError) {
    // Log the full Supabase error object so we can see code + details
    console.error("[uploadResource] DB error:", {
      message: dbError.message,
      code:    dbError.code,
      details: dbError.details,
      hint:    dbError.hint,
    });
    throw new Error(`Database error (${dbError.code}): ${dbError.message}${dbError.details ? " — " + dbError.details : ""}${dbError.hint ? " — Hint: " + dbError.hint : ""}`);
  }

  return data as Resource;
}