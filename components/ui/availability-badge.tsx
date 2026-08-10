import { Badge } from "@/components/ui/badge";
import { portfolioContent } from "@/content/portfolio";
import type { AvailabilityStatus } from "@/content/portfolio";
import { cn } from "@/lib/utils";

interface AvailabilityBadgeProps {
  status?: AvailabilityStatus;
  className?: string;
}

export function AvailabilityBadge({
  status = portfolioContent.availability.status,
  className,
}: AvailabilityBadgeProps) {
  let label = "Open to projects";
  let showPulse = false;
  let isGreen = true;

  if (status === "open") {
    label = "Open to projects";
    showPulse = true;
    isGreen = true;
  } else if (status === "limited") {
    label = "Limited availability";
    showPulse = false;
    isGreen = true;
  } else if (status === "unavailable") {
    label = "Currently unavailable";
    showPulse = false;
    isGreen = false;
  }

  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium inline-flex items-center gap-2",
        isGreen
          ? "border-accent-green-border bg-accent-green-subtle/50 text-foreground"
          : "border-border bg-muted/50 text-muted-foreground",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {showPulse && (
          <span
            className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"
            aria-hidden="true"
          />
        )}
        <span
          className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            isGreen ? "bg-accent-green" : "bg-muted-foreground/60"
          )}
          aria-hidden="true"
        />
      </span>
      {label}
    </Badge>
  );
}
