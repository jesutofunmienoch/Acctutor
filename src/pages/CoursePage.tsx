import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { courses, resources, questions } from "@/lib/mock-data";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { FileIcon } from "@/components/shared/FileIcon";
import { UploadModal } from "@/components/course/UploadModal";
import { AskQuestionModal } from "@/components/course/AskQuestionModal";
import { Download, Heart, Eye, MessageCircle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const tabs = ["Resources", "Q&A", "About"];
const typeFilters = ["All", "Past Questions", "Lecture Notes", "Assignments", "Textbooks"];

const CoursePage = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id) || courses[0];
  const courseResources = resources.filter((r) => r.courseId === course.id);
  const courseQuestions = questions.filter((q) => q.courseId === course.id);

  const [tab, setTab] = useState("Resources");
  const [typeFilter, setTypeFilter] = useState("All");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [downloadCounts, setDownloadCounts] = useState<Record<string, number>>({});

  const toggleBookmark = (rid: string) => {
    setBookmarked((prev) => {
      const next = new Set(prev);
      if (next.has(rid)) next.delete(rid); else next.add(rid);
      return next;
    });
  };

  const handleDownload = (rid: string, original: number) => {
    setDownloadCounts((prev) => ({ ...prev, [rid]: (prev[rid] || original) + 1 }));
    toast({ title: "📥 Download started!" });
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link to="/browse" className="hover:text-foreground">UI</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="hover:text-foreground cursor-pointer">Computer Science</span>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground font-medium">{course.code}</span>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold mb-3">{course.name}</h1>
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <StatusBadge variant="amber">{course.level}L</StatusBadge>
          <StatusBadge variant="gray">{course.semester} Semester</StatusBadge>
          <StatusBadge variant="blue">📄 {course.resourceCount} Resources</StatusBadge>
          <StatusBadge variant="gray">💬 {course.questionCount} Questions</StatusBadge>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setUploadOpen(true)} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
            Upload Resource
          </button>
          <button onClick={() => setAskOpen(true)} className="rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-muted transition-colors">
            Ask a Question
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex gap-6 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      {tab === "Resources" && (
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {typeFilters.map((f) => (
              <button
                key={f}
                onClick={() => setTypeFilter(f)}
                className={cn(
                  "pill-badge transition-colors",
                  typeFilter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {courseResources.map((r) => (
              <div key={r.id} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 card-hover">
                <FileIcon fileType={r.fileType} className="mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-sm truncate">{r.title}</p>
                    <StatusBadge variant={r.type === "past_question" ? "green" : r.type === "lecture_note" ? "blue" : "amber"}>
                      {r.type === "past_question" ? "Past Question" : r.type === "lecture_note" ? "Lecture Note" : "Assignment"}
                    </StatusBadge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{r.year} · {r.semester} Semester · {r.fileSize}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1 mb-2">{r.description}</p>
                  <div className="flex items-center gap-2">
                    <UserAvatar initials={r.uploader.avatar} size="sm" />
                    <span className="text-xs text-muted-foreground">{r.uploader.name} · {r.uploadedAt}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-xs text-muted-foreground">📥 {downloadCounts[r.id] || r.downloads}</span>
                  <button
                    onClick={() => handleDownload(r.id, r.downloads)}
                    className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-1"
                  >
                    <Download className="h-3 w-3" /> Download
                  </button>
                  <button onClick={() => toggleBookmark(r.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <Heart className={cn("h-4 w-4", bookmarked.has(r.id) && "fill-destructive text-destructive")} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "Q&A" && (
        <div>
          <div className="flex justify-end mb-4">
            <button onClick={() => setAskOpen(true)} className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
              Ask a Question
            </button>
          </div>
          <div className="space-y-3">
            {courseQuestions.map((q) => (
              <div key={q.id} className="rounded-xl border border-border bg-card p-4 card-hover relative">
                {q.isAnswered ? (
                  <StatusBadge variant="green" className="absolute top-4 right-4">✅ Answered</StatusBadge>
                ) : (
                  <StatusBadge variant="amber" className="absolute top-4 right-4">Awaiting Answer</StatusBadge>
                )}
                <p className="font-semibold text-sm mb-2 pr-28">{q.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{q.body}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {q.tags.map((t) => (
                    <span key={t} className="pill-badge bg-muted text-muted-foreground text-[10px]">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <UserAvatar initials={q.author.avatar} size="sm" />
                    <span>{q.author.name}</span>
                    <span>· {q.postedAt}</span>
                  </div>
                  <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {q.views}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="h-3 w-3" /> {q.answerCount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "About" && (
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-display font-bold mb-3">About this course</h3>
          <p className="text-sm text-muted-foreground mb-6">{course.description}</p>
          <h4 className="font-semibold text-sm mb-2">Prerequisites</h4>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>CSC 201 — Introduction to Programming</li>
            <li>CSC 205 — Discrete Mathematics</li>
          </ul>
        </div>
      )}

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} />
      <AskQuestionModal open={askOpen} onClose={() => setAskOpen(false)} />
    </div>
  );
};

export default CoursePage;
