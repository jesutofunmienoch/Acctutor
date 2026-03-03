"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "10,284", label: "Resources" },
  { value: "583", label: "Courses" },
  { value: "48", label: "Universities" },
  { value: "21,000+", label: "Students" },
];

export function StatsBar() {
  return (
    <section className="stats-band py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-3xl sm:text-4xl font-display font-extrabold">{s.value}</p>
              <p className="text-sm mt-1 opacity-70">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
