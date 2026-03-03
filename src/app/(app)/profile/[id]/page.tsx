// src/app/profile/[id]/page.tsx
"use client"
import { useState } from "react";
import { currentUser, resources, questions } from "@/lib/mock-data";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { FileIcon } from "@/components/shared/FileIcon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { cn } from "@/lib/utils";

const tabs = ["Uploaded Resources", "Questions", "Answers"];

const ProfilePage = () => {
  const [tab, setTab] = useState("Uploaded Resources");
  const userResources = resources.filter((r) => r.uploader.avatar === currentUser.avatar);

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Header card */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <UserAvatar initials={currentUser.avatar} size="lg" />
          <div>
            <h1 className="text-xl font-display font-extrabold">{currentUser.name}</h1>
            <p className="text-sm text-muted-foreground">{currentUser.university} · {currentUser.department} · {currentUser.level}L</p>
            <p className="text-xs text-muted-foreground mt-1">Member since {currentUser.joinedAt}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Uploads", value: currentUser.stats.uploads },
            { label: "Downloads", value: currentUser.stats.downloads.toLocaleString() },
            { label: "Questions", value: currentUser.stats.questions },
            { label: "Answers", value: currentUser.stats.answers },
          ].map((s) => (
            <div key={s.label} className="text-center p-3 rounded-xl bg-muted/50">
              <p className="text-lg font-display font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-6 overflow-x-auto">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={cn("pb-3 text-sm font-medium border-b-2 whitespace-nowrap", tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground")}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === "Uploaded Resources" && (
        <div className="space-y-3">
          {userResources.length > 0 ? userResources.map((r) => (
            <div key={r.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <FileIcon fileType={r.fileType} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.uploadedAt} · 📥 {r.downloads}</p>
              </div>
            </div>
          )) : (
            <p className="text-sm text-muted-foreground py-8 text-center">No uploaded resources yet.</p>
          )}
        </div>
      )}

      {tab === "Questions" && (
        <div className="space-y-3">
          {questions.slice(0, 2).map((q) => (
            <div key={q.id} className="rounded-xl border border-border bg-card p-4">
              <p className="text-sm font-semibold mb-1">{q.title}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{q.postedAt}</span>
                <span>· {q.answerCount} answers</span>
                {q.isAnswered && <StatusBadge variant="green">Answered</StatusBadge>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "Answers" && (
        <p className="text-sm text-muted-foreground py-8 text-center">Your answers will appear here.</p>
      )}
    </div>
  );
};

export default ProfilePage;
