import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  count,
  size = "sm",
  className,
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const starSize = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Star className={cn(starSize, "fill-amber-400 text-amber-400")} />
      <span className="font-medium text-foreground">{rating.toFixed(1)}</span>
      {typeof count === "number" && (
        <span className="text-sm text-muted-foreground">({count})</span>
      )}
    </div>
  );
}
