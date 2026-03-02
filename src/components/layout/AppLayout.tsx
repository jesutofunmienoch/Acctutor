import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Home, Search, BookOpen, Bookmark, HelpCircle, Upload, Settings, LogOut, Menu, X } from "lucide-react";
import { currentUser } from "@/lib/mock-data";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { UploadModal } from "@/components/course/UploadModal";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", icon: Home, to: "/dashboard" },
  { label: "Browse Courses", icon: Search, to: "/browse" },
  { label: "My Resources", icon: BookOpen, to: "/profile/me" },
  { label: "Bookmarks", icon: Bookmark, to: "/bookmarks" },
  { label: "My Questions", icon: HelpCircle, to: "/profile/me?tab=questions" },
  { label: "Settings", icon: Settings, to: "/settings" },
];

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const location = useLocation();

  const isActive = (to: string) => location.pathname === to || (to !== "/dashboard" && location.pathname.startsWith(to.split("?")[0]));

  const SidebarContent = () => (
    <>
      <div className="p-4 border-b border-border">
        <Link to="/" className="flex items-center gap-2 mb-4">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-display text-sm font-bold">A</span>
          </div>
          <span className="font-display text-lg font-bold">AcadEx</span>
        </Link>
        <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
          <UserAvatar initials={currentUser.avatar} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground">{currentUser.university.split(" ").pop()} · {currentUser.level}L</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            onClick={() => setSidebarOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              isActive(item.to) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
        <button
          onClick={() => { setUploadOpen(true); setSidebarOpen(false); }}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground w-full"
        >
          <Upload className="h-4 w-4" />
          Upload Resource
        </button>
      </nav>

      <div className="p-3 border-t border-border">
        <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
          <LogOut className="h-4 w-4" />
          Log out
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 flex-col border-r border-border bg-card fixed h-full">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border z-50 flex flex-col lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 h-14 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-4 lg:hidden">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" className="ml-3 font-display font-bold">AcadEx</Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex justify-around py-2 z-30">
          {[
            { icon: Home, to: "/dashboard", label: "Home" },
            { icon: Search, to: "/browse", label: "Browse" },
            { icon: Upload, to: "#", label: "Upload", action: () => setUploadOpen(true) },
            { icon: BookOpen, to: "/profile/me", label: "Profile" },
          ].map((item) => (
            item.action ? (
              <button key={item.label} onClick={item.action} className="flex flex-col items-center gap-0.5 text-muted-foreground text-xs">
                <item.icon className="h-5 w-5" />{item.label}
              </button>
            ) : (
              <Link key={item.label} to={item.to} className={cn("flex flex-col items-center gap-0.5 text-xs", isActive(item.to) ? "text-primary" : "text-muted-foreground")}>
                <item.icon className="h-5 w-5" />{item.label}
              </Link>
            )
          ))}
        </nav>
      </div>

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </div>
  );
}
