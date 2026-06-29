import { Badge } from "@/components/ui/badge";
import { BOOKING_STATUS, BOOKING_STATUS_LABELS } from "@/lib/constants";

const variantByStatus: Record<
  string,
  "default" | "success" | "warning" | "destructive" | "secondary"
> = {
  [BOOKING_STATUS.PENDING]: "warning",
  [BOOKING_STATUS.CONFIRMED]: "success",
  [BOOKING_STATUS.COMPLETED]: "secondary",
  [BOOKING_STATUS.CANCELLED]: "destructive",
};

export function BookingStatusBadge({ status }: { status: string }) {
  return (
    <Badge variant={variantByStatus[status] ?? "secondary"}>
      {BOOKING_STATUS_LABELS[status as keyof typeof BOOKING_STATUS_LABELS] ??
        status}
    </Badge>
  );
}
