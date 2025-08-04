import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: "default" | "success" | "warning";
}

export function StatCard({
  title,
  value,
  description,
  icon,
  className,
  variant = "default"
}: StatCardProps) {
  return (
    <Card className={cn(
      "p-6 bg-gradient-card border-0 shadow-soft hover:shadow-elevation transition-all duration-300",
      variant === "success" && "border-l-4 border-l-success",
      variant === "warning" && "border-l-4 border-l-warning",
      className
    )}>
      <div className="flex items-center justify-between space-y-0 pb-2">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        {icon && (
          <div className={cn(
            "p-2 rounded-lg",
            variant === "success" && "bg-success/10 text-success",
            variant === "warning" && "bg-warning/10 text-warning",
            variant === "default" && "bg-primary/10 text-primary"
          )}>
            {icon}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    </Card>
  );
}