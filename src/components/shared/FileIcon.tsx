import { FileText, Presentation, File } from "lucide-react";
import { cn } from "@/lib/utils";

const config: Record<string, { icon: typeof FileText; bg: string; color: string }> = {
  pdf: { icon: FileText, bg: "bg-destructive/10", color: "text-destructive" },
  ppt: { icon: Presentation, bg: "bg-accent/10", color: "text-accent" },
  doc: { icon: File, bg: "bg-primary/10", color: "text-primary" },
};

export function FileIcon({ fileType, className }: { fileType: string; className?: string }) {
  const c = config[fileType] || config.pdf;
  const Icon = c.icon;
  return (
    <div className={cn("h-10 w-10 rounded-lg flex items-center justify-center", c.bg, className)}>
      <Icon className={cn("h-5 w-5", c.color)} />
    </div>
  );
}
