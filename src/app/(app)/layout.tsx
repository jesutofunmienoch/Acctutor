"use client";

// src/app/(app)/layout.tsx
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import {
  LayoutDashboard, BookOpen, Bookmark,
  Search, Settings, User, Menu, X, Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/browse",    label: "Browse",    icon: BookOpen },
  { href: "/search",    label: "Search",    icon: Search },
  { href: "/upload",    label: "Upload",    icon: Upload },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/settings",  label: "Settings",  icon: Settings },
];

function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <aside className="flex flex-col h-full bg-card border-r border-border w-64">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-border shrink-0">
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-display text-sm font-bold">A</span>
        </div>
        <span className="font-display text-xl font-bold text-foreground">AccTutor</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
                href === "/upload" && !active && "border border-dashed border-border mt-2"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
              {href === "/upload" && (
                <span className="ml-auto text-[10px] bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 font-semibold leading-tight">
                  NEW
                </span>
              )}
            </Link>
          );
        })}

        {user && (
          <Link
            href={`/profile/${user.id}`}
            onClick={onClose}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              pathname.startsWith("/profile")
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <User className="h-4 w-4 shrink-0" />
            Profile
          </Link>
        )}
      </nav>

      {/* User footer — Clerk UserButton */}
      <div className="px-3 pb-4 border-t border-border pt-4 shrink-0">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
          <UserButton
            afterSignOutUrl="/login"
            appearance={{ elements: { avatarBox: "h-8 w-8 rounded-full" } }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">
              {user?.fullName ?? user?.username ?? "Student"}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user?.primaryEmailAddress?.emailAddress ?? ""}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0">
        <Sidebar />
      </div>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 h-16 bg-card border-b border-border flex items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-display text-sm font-bold">A</span>
          </div>
          <span className="font-display text-xl font-bold">AccTutor</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/upload" className="rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            Upload
          </Link>
          <UserButton afterSignOutUrl="/login" />
          <button onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-72 flex flex-col">
            <button className="absolute top-4 right-4 z-10 text-muted-foreground" onClick={() => setMobileOpen(false)}>
              <X className="h-5 w-5" />
            </button>
            <Sidebar onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Page content */}
      <main className="flex-1 lg:pl-64">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-20 lg:pt-8 pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}