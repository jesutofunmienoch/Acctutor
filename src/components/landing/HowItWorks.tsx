"use client";
import { motion } from "framer-motion";

const steps = [
  { num: 1, icon: "🔍", title: "Search Your Course", desc: "Type your course code or name to find it instantly." },
  { num: 2, icon: "📥", title: "Download Resources", desc: "Get past questions, notes, and assignments — all free." },
  { num: 3, icon: "🤝", title: "Give Back", desc: "Upload your own materials to help fellow students." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground">
            Simple as 1, 2, 3
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] border-t-2 border-dashed border-border" />

          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              className="relative text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl relative z-10">
                {s.icon}
              </div>
              <span className="pill-badge bg-accent text-accent-foreground mb-3 inline-flex">
                Step {s.num}
              </span>
              <h3 className="text-lg font-display font-bold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
