"use client";

// src/app/(app)/browse/page.tsx
import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { motion, AnimatePresence } from "framer-motion";
import { supabase, fetchCourses } from "@/lib/supabase";

// ── Typed interfaces for Supabase joined data ──────────────────

interface University {
  id: string;
  name: string;
  short: string;
}

interface Department {
  name: string;
  universities: University | null;
}

interface CourseWithRefs {
  id: string;
  code: string;
  name: string;
  level: string;
  semester: string;
  description: string | null;
  department_id: string;
  departments: Department | null;
}

// ── Page ───────────────────────────────────────────────────────

export default function BrowsePage() {
  const [query, setQuery]             = useState("");
  const [selectedUni, setSelectedUni] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [courses, setCourses]         = useState<CourseWithRefs[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading]         = useState(true);

  useEffect(() => {
    async function load() {
      const [coursesData, { data: uniData }] = await Promise.all([
        fetchCourses(),
        supabase.from("universities").select("*").order("name"),
      ]);
      setCourses(coursesData as CourseWithRefs[]);
      setUniversities((uniData as University[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = courses.filter((c) => {
    const matchesQuery =
      !query ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.code.toLowerCase().includes(query.toLowerCase());
    const matchesUni =
      !selectedUni || c.departments?.universities?.id === selectedUni;
    return matchesQuery && matchesUni;
  });

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div>
        <h1 className="text-2xl font-display font-extrabold">Browse Courses</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Find past questions, notes, and resources for any course.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses, departments, past questions..."
          className="w-full rounded-xl border border-input bg-card pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2"
          onClick={() => setFiltersOpen(true)}
        >
          <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>

      <div className="flex gap-6">

        {/* Desktop sidebar filters */}
        <aside className="hidden lg:block w-60 shrink-0 space-y-6">
          <FilterContent
            universities={universities}
            selectedUni={selectedUni}
            setSelectedUni={setSelectedUni}
          />
        </aside>

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {filtersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                className="absolute inset-0 bg-foreground/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setFiltersOpen(false)}
              />
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-card rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <FilterContent
                  universities={universities}
                  selectedUni={selectedUni}
                  setSelectedUni={setSelectedUni}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Course grid */}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-4">
            {loading ? "Loading courses…" : `Showing ${filtered.length} courses`}
          </p>

          {/* Skeleton loading */}
          {loading && (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-5 animate-pulse"
                >
                  <div className="h-4 bg-muted rounded w-1/2 mb-3" />
                  <div className="h-5 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-full mb-4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-4xl mb-3">🔍</p>
              <p className="font-semibold">No courses found</p>
              <p className="text-sm mt-1">Try a different search or clear filters.</p>
            </div>
          )}

          {/* Results */}
          {!loading && filtered.length > 0 && (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={`/course/${c.id}`}
                    className="block rounded-xl border border-border bg-card p-5 card-hover transition-all"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <StatusBadge variant="amber">{c.level}L</StatusBadge>
                      <StatusBadge variant="gray">{c.semester} Sem</StatusBadge>
                    </div>
                    <p className="text-primary font-display font-bold mb-1">{c.code}</p>
                    <p className="text-sm font-semibold mb-1">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {c.departments?.name ?? "—"} · {c.departments?.universities?.short ?? "—"}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Filter sidebar component ───────────────────────────────────

function FilterContent({
  universities,
  selectedUni,
  setSelectedUni,
}: {
  universities: University[];
  selectedUni: string;
  setSelectedUni: (v: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-3">University</h4>
        <div className="space-y-2">
          {universities.map((u) => (
            <label key={u.id} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="uni"
                checked={selectedUni === u.id}
                onChange={() => setSelectedUni(u.id)}
                className="text-primary"
              />
              {u.short}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold mb-3">Level</h4>
        <div className="space-y-2">
          {["100", "200", "300", "400", "500"].map((l) => (
            <label key={l} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" className="rounded border-input" /> {l}L
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => setSelectedUni("")}
        className="text-sm text-primary hover:underline"
      >
        Clear Filters
      </button>
    </div>
  );
}