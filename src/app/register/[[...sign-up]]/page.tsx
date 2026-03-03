"use client";

// src/app/register/page.tsx
import { SignUp } from "@clerk/nextjs";
import { motion } from "framer-motion";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex">

      {/* ── Left branding panel ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 bg-[hsl(var(--primary-dark))] items-center justify-center p-12">
        <motion.div
          className="max-w-md text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="h-14 w-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-display text-2xl font-bold">A</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold text-white mb-4">
            Join AccTutor
          </h2>
          <p className="text-white/70 text-lg">
            Access thousands of past questions, notes, and more — completely free.
          </p>

          {/* Feature list */}
          <div className="mt-10 space-y-3 text-left">
            {[
              "Past questions from top Nigerian universities",
              "Lecture notes uploaded by students like you",
              "Ask questions, get answers from peers",
              "100% free, always",
            ].map((f) => (
              <div key={f} className="flex items-start gap-2">
                <span className="text-white mt-0.5">✅</span>
                <p className="text-white/80 text-sm">{f}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4 text-center">
            {[
              { value: "50K+", label: "Resources" },
              { value: "120+", label: "Courses" },
              { value: "15K+", label: "Students" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 p-4">
                <p className="text-white font-display font-extrabold text-xl">{s.value}</p>
                <p className="text-white/60 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Right — Clerk SignUp ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background overflow-y-auto">
        <motion.div
          className="w-full max-w-md py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display text-sm font-bold">A</span>
            </div>
            <span className="font-display text-xl font-bold">AccTutor</span>
          </div>

          <SignUp
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "shadow-none border border-border rounded-2xl bg-card p-6 w-full",
                headerTitle: "font-display font-extrabold text-foreground text-xl",
                headerSubtitle: "text-muted-foreground text-sm",
                socialButtonsBlockButton:
                  "border border-border rounded-xl text-sm font-medium hover:bg-muted transition-colors w-full",
                socialButtonsBlockButtonText: "text-foreground font-medium",
                formFieldInput:
                  "rounded-xl border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring w-full px-4 py-2.5",
                formFieldLabel: "text-sm font-medium text-foreground mb-1.5 block",
                formButtonPrimary:
                  "w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors",
                footerActionLink: "text-primary font-medium hover:underline",
                footerActionText: "text-muted-foreground text-sm",
                dividerLine: "bg-border",
                dividerText: "text-muted-foreground text-xs",
                alertText: "text-destructive text-sm",
                identityPreviewText: "text-foreground",
                formResendCodeLink: "text-primary",
              },
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}