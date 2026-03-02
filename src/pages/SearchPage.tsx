import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import { courses, resources, questions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/shared/EmptyState";

const searchTabs = ["All", "Resources", "Courses", "Questions"];

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [tab, setTab] = useState("All");

  const q = query.toLowerCase();
  const matchedCourses = courses.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
  const matchedResources = resources.filter((r) => r.title.toLowerCase().includes(q));
  const matchedQuestions = questions.filter((qn) => qn.title.toLowerCase().includes(q));

  const highlight = (text: string) => {
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return text;
    return <>{text.slice(0, idx)}<mark className="bg-accent/30 rounded px-0.5">{text.slice(idx, idx + q.length)}</mark>{text.slice(idx + q.length)}</>;
  };

  const hasResults = matchedCourses.length > 0 || matchedResources.length > 0 || matchedQuestions.length > 0;

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-xl border border-input bg-card pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          autoFocus
        />
      </div>

      <div className="flex gap-4 border-b border-border overflow-x-auto">
        {searchTabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cn("pb-3 text-sm font-medium border-b-2 whitespace-nowrap", tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground")}>
            {t}
          </button>
        ))}
      </div>

      {!q && <p className="text-sm text-muted-foreground">Type something to search.</p>}

      {q && !hasResults && (
        <EmptyState icon="🔍" title={`No results for "${query}"`} description="Try different keywords." />
      )}

      {q && hasResults && (
        <div className="space-y-6">
          {(tab === "All" || tab === "Courses") && matchedCourses.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold mb-3">Courses</h3>
              <div className="space-y-2">
                {matchedCourses.map((c) => (
                  <Link key={c.id} to={`/course/${c.id}`} className="block rounded-xl border border-border bg-card p-4 hover:bg-muted/50 transition-colors">
                    <p className="text-sm font-semibold">{highlight(c.code)} — {highlight(c.name)}</p>
                    <p className="text-xs text-muted-foreground">{c.level}L · {c.semester} Semester</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
          {(tab === "All" || tab === "Resources") && matchedResources.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold mb-3">Resources</h3>
              <div className="space-y-2">
                {matchedResources.map((r) => (
                  <div key={r.id} className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold">{highlight(r.title)}</p>
                    <p className="text-xs text-muted-foreground">{r.type} · {r.year}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {(tab === "All" || tab === "Questions") && matchedQuestions.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold mb-3">Questions</h3>
              <div className="space-y-2">
                {matchedQuestions.map((qn) => (
                  <div key={qn.id} className="rounded-xl border border-border bg-card p-4">
                    <p className="text-sm font-semibold">{highlight(qn.title)}</p>
                    <p className="text-xs text-muted-foreground">{qn.answerCount} answers · {qn.views} views</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
