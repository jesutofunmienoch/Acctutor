"use client";

// src/app/(app)/upload/page.tsx
import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { Upload, FileText, X, CheckCircle2, AlertCircle, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { uploadResource, fetchCourses } from "@/lib/supabase";
import type { Course, ResourceType } from "@/lib/supabase";

const resourceTypes: { value: ResourceType; label: string }[] = [
  { value: "past_question", label: "Past Question" },
  { value: "lecture_note",  label: "Lecture Note" },
  { value: "assignment",    label: "Assignment" },
  { value: "textbook",      label: "Textbook" },
];

const years = ["2025", "2024", "2023", "2022", "2021", "2020", "2019"];
const semesters = ["First", "Second"];
const ACCEPTED = [".pdf", ".doc", ".docx", ".ppt", ".pptx"];
const MAX_SIZE_MB = 20;

export default function UploadPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser(); // ← Clerk, replaces supabase.auth.getUser()

  const [title, setTitle]             = useState("");
  const [type, setType]               = useState<ResourceType>("past_question");
  const [year, setYear]               = useState("2024");
  const [semester, setSemester]       = useState("First");
  const [description, setDescription] = useState("");
  const [courseId, setCourseId]       = useState("");
  const [file, setFile]               = useState<File | null>(null);
  const [dragging, setDragging]       = useState(false);

  const [courses, setCourses]               = useState<Course[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [progress, setProgress]   = useState(0);
  const [success, setSuccess]     = useState(false);
  const [error, setError]         = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .catch(console.error)
      .finally(() => setCoursesLoading(false));
  }, []);

  const onDragOver  = useCallback((e: React.DragEvent) => { e.preventDefault(); setDragging(true); }, []);
  const onDragLeave = useCallback(() => setDragging(false), []);
  const onDrop      = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) validateAndSetFile(dropped);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function validateAndSetFile(f: File) {
    setError("");
    const ext = "." + f.name.split(".").pop()?.toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      setError("File type not allowed. Accepted: " + ACCEPTED.join(", "));
      return;
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      setError("File too large. Max size is " + MAX_SIZE_MB + " MB.");
      return;
    }
    setFile(f);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Please enter a title.");
    if (!courseId)     return setError("Please select a course.");
    if (!file)         return setError("Please attach a file.");

    // Clerk user ID — no more "You must be logged in" error
    const uploaderId = user?.id ?? "anonymous";

    setUploading(true);
    setProgress(20);

    try {
      const timer = setInterval(() => setProgress((p) => Math.min(p + 10, 85)), 300);
      await uploadResource({ courseId, title, description, type, year, semester, file, uploaderId });
      clearInterval(timer);
      setProgress(100);
      setSuccess(true);
      setTimeout(() => router.push("/browse"), 1800);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Upload failed. Please try again.";
      setError(message);
      setProgress(0);
    } finally {
      setUploading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 text-center">
        <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-success" />
        </div>
        <h2 className="text-xl font-display font-extrabold">Upload Successful!</h2>
        <p className="text-sm text-muted-foreground">Your resource has been published. Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 lg:pb-0">
      <div>
        <h1 className="text-2xl font-display font-extrabold">Upload Resource</h1>
        <p className="text-sm text-muted-foreground mt-1">Share past questions, notes, and more with fellow students.</p>
        {isLoaded && user && (
          <p className="text-xs text-muted-foreground mt-1">
            Uploading as{" "}
            <span className="font-medium text-foreground">
              {user.fullName ?? user.primaryEmailAddress?.emailAddress}
            </span>
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <div>
          <label className="text-sm font-medium mb-1.5 block">
            Title <span className="text-destructive">*</span>
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. CSC 301 — 2023 Final Exam Past Questions"
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Course */}
        <div>
          <label className="text-sm font-medium mb-1.5 block">
            Course <span className="text-destructive">*</span>
          </label>
          {coursesLoading ? (
            <div className="w-full rounded-xl border border-input bg-muted px-4 py-2.5 text-sm flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin shrink-0" />
              Loading courses...
            </div>
          ) : (
            <div className="relative">
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="w-full appearance-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring pr-10"
              >
                <option value="">Select a course</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          )}
          {!coursesLoading && courses.length === 0 && (
            <p className="text-xs text-destructive mt-1">No courses found. Run the SQL schema in Supabase.</p>
          )}
        </div>

        {/* Type + Year + Semester */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Resource Type</label>
            <div className="relative">
              <select value={type} onChange={(e) => setType(e.target.value as ResourceType)}
                className="w-full appearance-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring pr-8">
                {resourceTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Year</label>
            <div className="relative">
              <select value={year} onChange={(e) => setYear(e.target.value)}
                className="w-full appearance-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring pr-8">
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Semester</label>
            <div className="relative">
              <select value={semester} onChange={(e) => setSemester(e.target.value)}
                className="w-full appearance-none rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring pr-8">
                {semesters.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm font-medium mb-1.5 block">
            Description <span className="text-muted-foreground font-normal">(optional)</span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="What's in this file? Any context that helps others?"
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>

        {/* File drop zone */}
        <div>
          <label className="text-sm font-medium mb-1.5 block">
            File <span className="text-destructive">*</span>
          </label>
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "relative rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors",
              dragging ? "border-primary bg-primary/5"
                : file ? "border-success bg-success/5"
                : "border-border hover:border-primary/50 hover:bg-muted/30"
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED.join(",")}
              className="sr-only"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) validateAndSetFile(f); }}
            />
            {file ? (
              <div className="flex items-center justify-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5 text-success" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-sm font-semibold truncate max-w-xs">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  className="ml-auto text-muted-foreground hover:text-destructive transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div>
                <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">Drag &amp; drop or click to browse</p>
                <p className="text-xs text-muted-foreground mt-1">{ACCEPTED.join(", ")} · max {MAX_SIZE_MB} MB</p>
              </div>
            )}
          </div>
        </div>

        {/* Progress */}
        {uploading && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Uploading...</span><span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />{error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={uploading || !isLoaded}
          className={cn(
            "w-full rounded-xl py-3 text-sm font-semibold transition-colors flex items-center justify-center gap-2",
            uploading || !isLoaded
              ? "bg-primary/50 text-primary-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {uploading
            ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading...</>
            : <><Upload className="h-4 w-4" /> Upload Resource</>}
        </button>
      </form>
    </div>
  );
}