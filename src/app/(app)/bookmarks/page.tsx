// src/app/(app)/bookmarks/[id]/page.tsx
"use client";
import { EmptyState } from "@/components/shared/EmptyState";
import { resources } from "@/lib/mock-data";
import { FileIcon } from "@/components/shared/FileIcon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { useParams } from "next/navigation";

const Bookmarks = () => {
  // Simulate some bookmarked resources
  const bookmarked = resources.slice(0, 2);

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-display font-extrabold">Your Bookmarks</h1>
        <StatusBadge variant="gray">{bookmarked.length}</StatusBadge>
      </div>

      {bookmarked.length === 0 ? (
        <EmptyState icon="📌" title="No bookmarks yet" description="Save resources from any course page." />
      ) : (
        <div className="space-y-3">
          {bookmarked.map((r) => (
            <div key={r.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 card-hover">
              <FileIcon fileType={r.fileType} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{r.title}</p>
                <p className="text-xs text-muted-foreground">{r.description}</p>
                <p className="text-xs text-muted-foreground mt-1">📥 {r.downloads} downloads · {r.uploadedAt}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
