import { motion } from "framer-motion";

const features = [
  { icon: "📂", title: "Organized by Course", desc: "Resources live on course pages, not scattered in chats." },
  { icon: "🔍", title: "Full-Text Search", desc: "Search across courses, universities, and departments." },
  { icon: "📝", title: "Past Questions Hub", desc: "Every past exam, organized by year and semester." },
  { icon: "💬", title: "Course Q&A", desc: "Ask questions about any course. Get answers from seniors." },
  { icon: "✅", title: "Trusted Uploads", desc: "Uploads attributed to real students. Rate content quality." },
  { icon: "📱", title: "Works on Mobile", desc: "Fully responsive, works on any device or connection." },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground">
            Everything you need to ace your courses
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Built specifically for the way Nigerian students study and share resources.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="rounded-xl border border-border bg-card p-6 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <span className="text-3xl mb-4 block">{f.icon}</span>
              <h3 className="font-display font-bold text-base mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
