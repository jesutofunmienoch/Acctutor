"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import { courses, resources, questions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/shared/EmptyState";

function SearchContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [tab, setTab] = useState("All");
  const q = query.toLowerCase();
  const matchedCourses = courses.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
  const matchedResources = resources.filter((r) => r.title.toLowerCase().includes(q));
  const matchedQuestions = questions.filter((qn) => qn.title.toLowerCase().includes(q));
  const hasResults = matchedCourses.length > 0 || matchedResources.length > 0 || matchedQuestions.length > 0;

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." autoFocus
          className="w-full rounded-xl border border-input bg-card pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
      </div>
      <div className="flex gap-4 border-b border-border overflow-x-auto">
        {["All", "Resources", "Courses", "Questions"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("pb-3 text-sm font-medium border-b-2 whitespace-nowrap",
            tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground")}>
            {t}
          </button>
        ))}
      </div>
      {!q && <p className="text-sm text-muted-foreground">Type something to search.</p>}
      {q && !hasResults && <EmptyState icon="🔍" title={`No results for "${query}"`} description="Try different keywords." />}
      {q && hasResults && (
        <div className="space-y-6">
          {(tab === "All" || tab === "Courses") && matchedCourses.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold mb-3">Courses</h3>
              <div className="space-y-2">
                {matchedCourses.map((c) => (
                  <Link key={c.id} href={`/course/${c.id}`} className="block rounded-xl border border-border bg-card p-4 hover:bg-muted/50 transition-colors">
                    <p className="text-sm font-semibold">{c.code} — {c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.level}L · {c.semester} Semester</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// useSearchParams needs Suspense in Next.js
export default function SearchPage() {
  return <Suspense><SearchContent /></Suspense>;
}