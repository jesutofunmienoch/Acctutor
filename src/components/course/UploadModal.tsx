import { useState } from "react";
import { X, Upload, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

export function UploadModal({ open, onClose }: UploadModalProps) {
  const [fileName, setFileName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const simulateUpload = () => {
    setUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploading(false);
            setFileName("");
            setProgress(0);
            onClose();
            toast({ title: "✅ Resource uploaded successfully!" });
          }, 300);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 100);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-foreground/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative bg-card rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold">Upload Resource</h2>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); simulateUpload(); }}>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Title</label>
                <input type="text" placeholder="e.g. 2023 Final Exam Past Questions" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Resource Type</label>
                  <select className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
                    <option>Past Question</option>
                    <option>Lecture Note</option>
                    <option>Assignment</option>
                    <option>Textbook</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Year</label>
                  <select className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
                    {[2024, 2023, 2022, 2021, 2020].map((y) => <option key={y}>{y}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Semester</label>
                <div className="flex gap-4">
                  {["First", "Second"].map((s) => (
                    <label key={s} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="radio" name="semester" defaultChecked={s === "First"} className="text-primary" /> {s}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Description (optional)</label>
                <textarea placeholder="Brief description of the resource..." className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring h-20 resize-none" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">File</label>
                {fileName ? (
                  <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                    <FileText className="h-5 w-5 text-destructive" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{fileName}</p>
                      <p className="text-xs text-muted-foreground">2.3 MB</p>
                    </div>
                    <button type="button" onClick={() => setFileName("")} className="text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
                  </div>
                ) : (
                  <div className="upload-zone" onClick={() => setFileName("exam_questions_2023.pdf")}>
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Drag & drop or click to browse</p>
                    <p className="text-xs text-muted-foreground mt-1">.pdf, .doc, .docx, .ppt, .pptx (max 20MB)</p>
                  </div>
                )}
              </div>

              {uploading && (
                <div className="rounded-full bg-muted h-2 overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-100" style={{ width: `${Math.min(progress, 100)}%` }} />
                </div>
              )}

              <button type="submit" disabled={uploading} className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50">
                {uploading ? "Uploading..." : "Upload Resource"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
