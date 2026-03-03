"use client";
import { allUniversityNames } from "@/lib/mock-data";
import { motion } from "framer-motion";

export function Universities() {
  return (
    <section id="universities" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold mb-4">
            Trusted across Nigerian universities
          </h2>
          <p className="text-muted-foreground mb-10">Join thousands of students from top institutions.</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3">
          {allUniversityNames.map((name, i) => (
            <motion.span
              key={name}
              className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold card-hover"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
