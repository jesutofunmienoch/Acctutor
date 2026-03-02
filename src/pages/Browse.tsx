import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { courses, universities, departments } from "@/lib/mock-data";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { motion, AnimatePresence } from "framer-motion";

const Browse = () => {
  const [query, setQuery] = useState("");
  const [selectedUni, setSelectedUni] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = courses.filter((c) => {
    if (query && !c.name.toLowerCase().includes(query.toLowerCase()) && !c.code.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses, departments, past questions..."
          className="w-full rounded-xl border border-input bg-card pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring transition-all"
        />
        <button className="lg:hidden absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setFiltersOpen(true)}>
          <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>

      <div className="flex gap-6">
        {/* Desktop filters */}
        <aside className="hidden lg:block w-60 shrink-0 space-y-6">
          <FilterContent selectedUni={selectedUni} setSelectedUni={setSelectedUni} />
        </aside>

        {/* Mobile filter drawer */}
        <AnimatePresence>
          {filtersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div className="absolute inset-0 bg-foreground/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setFiltersOpen(false)} />
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-card rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold">Filters</h3>
                  <button onClick={() => setFiltersOpen(false)}><X className="h-5 w-5" /></button>
                </div>
                <FilterContent selectedUni={selectedUni} setSelectedUni={setSelectedUni} />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Results */}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-4">Showing {filtered.length} courses</p>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/course/${c.id}`} className="block rounded-xl border border-border bg-card p-5 card-hover">
                  <div className="flex items-center gap-2 mb-3">
                    <StatusBadge variant="amber">{c.level}L</StatusBadge>
                    <StatusBadge variant="gray">{c.semester} Sem</StatusBadge>
                  </div>
                  <p className="text-primary font-display font-bold mb-1">{c.code}</p>
                  <p className="text-sm font-semibold mb-1">{c.name}</p>
                  <p className="text-xs text-muted-foreground mb-4">Computer Science · UI</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>📄 {c.resourceCount} resources</span>
                    <span>💬 {c.questionCount} questions</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

function FilterContent({ selectedUni, setSelectedUni }: { selectedUni: string; setSelectedUni: (v: string) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-semibold mb-3">University</h4>
        <div className="space-y-2">
          {universities.map((u) => (
            <label key={u.id} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="uni" checked={selectedUni === u.id} onChange={() => setSelectedUni(u.id)} className="text-primary" />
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
      <div>
        <h4 className="text-sm font-semibold mb-3">Resource Type</h4>
        <div className="space-y-2">
          {["Past Questions", "Notes", "Assignments", "Textbooks"].map((t) => (
            <label key={t} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" className="rounded border-input" /> {t}
            </label>
          ))}
        </div>
      </div>
      <button onClick={() => setSelectedUni("")} className="text-sm text-primary hover:underline">Clear Filters</button>
    </div>
  );
}

export default Browse;
