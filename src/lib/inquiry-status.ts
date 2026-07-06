export const INQUIRY_STATUSES = [
  "new",
  "reviewing",
  "quoted",
  "deposit_sent",
  "booked",
  "completed",
  "cancelled",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  reviewing: "Reviewing",
  quoted: "Quoted",
  deposit_sent: "Deposit sent",
  booked: "Booked",
  completed: "Completed",
  cancelled: "Cancelled",
};

const INQUIRY_STATUS_BADGES: Record<InquiryStatus, string> = {
  new: "bg-sky-50 text-sky-700 ring-sky-200",
  reviewing: "bg-violet-50 text-violet-700 ring-violet-200",
  quoted: "bg-amber-50 text-amber-800 ring-amber-200",
  deposit_sent: "bg-orange-50 text-orange-800 ring-orange-200",
  booked: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  completed: "bg-slate-100 text-slate-700 ring-slate-200",
  cancelled: "bg-rose-50 text-rose-700 ring-rose-200",
};

export function isInquiryStatus(value: unknown): value is InquiryStatus {
  return typeof value === "string" && INQUIRY_STATUSES.includes(value as InquiryStatus);
}

export function inquiryStatusLabel(status: InquiryStatus): string {
  return INQUIRY_STATUS_LABELS[status];
}

export function inquiryStatusBadgeClass(status: InquiryStatus): string {
  return INQUIRY_STATUS_BADGES[status];
}
