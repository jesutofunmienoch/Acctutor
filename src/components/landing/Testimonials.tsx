"use client";
import { testimonials } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { UserAvatar } from "@/components/shared/UserAvatar";

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.h2
          className="text-3xl sm:text-4xl font-display font-extrabold text-center mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          What students are saying
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="rounded-xl border border-border bg-card p-6 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-sm leading-relaxed text-foreground mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <UserAvatar initials={t.name.slice(0, 2).toUpperCase()} size="sm" />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
