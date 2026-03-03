"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, FileText, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="pill-badge bg-primary/10 text-primary mb-6 inline-flex">
              🇳🇬 Built for Nigerian Students
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-extrabold leading-[1.1] tracking-tight text-foreground mb-6">
              Every Past Question. Every Note.{" "}
              <span className="text-primary">One Place.</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Stop losing resources in WhatsApp groups. AccTutor gives every course a permanent, searchable academic home.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link
                href="/browse"
                className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                Browse Courses <span aria-hidden>→</span>
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                Upload a Resource
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["Free to use", "No sign-up to browse", "10,000+ resources"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-success" /> {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — floating card mockup */}
          <motion.div
            className="lg:col-span-2 relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              <div className="rounded-2xl border border-border bg-card shadow-xl p-5 rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-display font-bold text-xs">CSC</span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-primary">CSC 301</p>
                    <p className="text-xs text-muted-foreground">Data Structures & Algorithms</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {[
                    { icon: FileText, label: "2023 Final Exam Past Questions", sub: "PDF · 342 downloads" },
                    { icon: FileText, label: "Sorting Algorithms Notes", sub: "PDF · 198 downloads" },
                    { icon: MessageCircle, label: "Time complexity of Fibonacci?", sub: "3 answers · Answered" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
                      <item.icon className="h-4 w-4 text-primary shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">{item.label}</p>
                        <p className="text-[10px] text-muted-foreground">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                className="absolute -top-4 -right-4 rounded-xl bg-card border border-border shadow-md px-3 py-2 text-xs font-medium"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                📄 PDF uploaded
              </motion.div>
              <motion.div
                className="absolute -bottom-3 -left-4 rounded-xl bg-card border border-border shadow-md px-3 py-2 text-xs font-medium"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                ✅ Question answered
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}