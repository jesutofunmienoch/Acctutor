import { Link } from "react-router-dom";
import { currentUser, recentActivity, courses, resources } from "@/lib/mock-data";
import { Download, Upload as UploadIcon, MessageCircle, Bookmark, TrendingUp, ArrowUpRight } from "lucide-react";
import { FileIcon } from "@/components/shared/FileIcon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { UserAvatar } from "@/components/shared/UserAvatar";

const activityIcons: Record<string, typeof Download> = {
  download: Download,
  upload: UploadIcon,
  answer: MessageCircle,
  bookmark: Bookmark,
};

const activityColors: Record<string, string> = {
  download: "text-primary",
  upload: "text-success",
  answer: "text-accent",
  bookmark: "text-muted-foreground",
};

const Dashboard = () => {
  const stats = [
    { label: "Total Downloads", value: currentUser.stats.downloads.toLocaleString(), change: "+12%", icon: Download },
    { label: "Resources Uploaded", value: currentUser.stats.uploads, icon: UploadIcon },
    { label: "Questions Asked", value: currentUser.stats.questions, icon: MessageCircle },
    { label: "Bookmarks", value: currentUser.stats.bookmarks, icon: Bookmark },
  ];

  return (
    <div className="space-y-8 pb-20 lg:pb-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-extrabold">Good morning, {currentUser.name.split(" ")[0]} 👋</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's what's happening with your resources.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <s.icon className="h-5 w-5 text-muted-foreground" />
              {s.change && (
                <span className="flex items-center text-xs font-medium text-success">
                  <TrendingUp className="h-3 w-3 mr-0.5" />{s.change}
                </span>
              )}
            </div>
            <p className="text-2xl font-display font-extrabold">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Activity + Courses */}
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-xl border border-border bg-card p-5">
          <h2 className="font-display font-bold mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((a, i) => {
              const Icon = activityIcons[a.type] || Download;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center bg-muted ${activityColors[a.type]}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{a.text}</p>
                    <p className="text-xs text-muted-foreground">{a.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <h2 className="font-display font-bold mb-4">My Courses</h2>
          <div className="space-y-3">
            {courses.slice(0, 3).map((c) => (
              <Link key={c.id} to={`/course/${c.id}`} className="flex items-center justify-between rounded-xl p-3 hover:bg-muted/50 transition-colors group">
                <div>
                  <p className="text-sm font-semibold text-primary">{c.code}</p>
                  <p className="text-xs text-muted-foreground">{c.name}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Trending */}
      <div>
        <h2 className="font-display font-bold mb-4">Trending Resources This Week</h2>
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {resources.slice(0, 4).map((r) => (
            <div key={r.id} className="min-w-[260px] rounded-xl border border-border bg-card p-4 card-hover shrink-0">
              <div className="flex items-center gap-3 mb-3">
                <FileIcon fileType={r.fileType} />
                <StatusBadge variant={r.type === "past_question" ? "green" : r.type === "lecture_note" ? "blue" : "amber"}>
                  {r.type === "past_question" ? "Past Question" : r.type === "lecture_note" ? "Lecture Note" : "Assignment"}
                </StatusBadge>
              </div>
              <p className="text-sm font-semibold mb-1 line-clamp-1">{r.title}</p>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-1">{r.description}</p>
              <div className="flex items-center gap-2">
                <UserAvatar initials={r.uploader.avatar} size="sm" />
                <span className="text-xs text-muted-foreground">{r.uploader.name}</span>
                <span className="text-xs text-muted-foreground ml-auto">📥 {r.downloads}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
