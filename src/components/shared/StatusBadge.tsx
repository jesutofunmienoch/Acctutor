import { cn } from "@/lib/utils";

type BadgeVariant = "green" | "blue" | "amber" | "red" | "gray";

const variantClasses: Record<BadgeVariant, string> = {
  green: "bg-success/10 text-success",
  blue: "bg-primary/10 text-primary",
  amber: "bg-accent/10 text-accent",
  red: "bg-destructive/10 text-destructive",
  gray: "bg-muted text-muted-foreground",
};

interface StatusBadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function StatusBadge({ variant = "gray", children, className }: StatusBadgeProps) {
  return (
    <span className={cn("pill-badge font-semibold", variantClasses[variant], className)}>
      {children}
    </span>
  );
}
