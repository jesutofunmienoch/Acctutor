"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-display text-sm font-bold">A</span>
          </div>
          <span className="font-display text-xl font-bold text-foreground">AccTutor</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How it Works</a>
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#universities" className="hover:text-foreground transition-colors">Universities</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors">
            Log In
          </Link>
          <Link href="/register" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
            Get Started
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border overflow-hidden"
          >
            <div className="flex flex-col gap-3 p-4">
              <a href="#how-it-works" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>How it Works</a>
              <a href="#features" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>Features</a>
              <a href="#universities" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>Universities</a>
              <hr className="border-border" />
              <Link href="/login" className="text-sm font-medium" onClick={() => setOpen(false)}>Log In</Link>
              <Link href="/register" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground text-center" onClick={() => setOpen(false)}>
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}