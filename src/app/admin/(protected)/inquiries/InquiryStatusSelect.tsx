"use client";

import { useState, useTransition } from "react";
import {
  INQUIRY_STATUSES,
  inquiryStatusBadgeClass,
  inquiryStatusLabel,
  isInquiryStatus,
  type InquiryStatus,
} from "@/lib/inquiry-status";
import {
  setCakeInquiryStatus,
  setWeddingInquiryStatus,
} from "@/lib/admin-mutations-client";

type InquiryKind = "custom" | "wedding";

export function InquiryStatusSelect({
  id,
  kind,
  status,
}: {
  id: number;
  kind: InquiryKind;
  status: string;
}) {
  const initialStatus = isInquiryStatus(status) ? status : "new";
  const [current, setCurrent] = useState<InquiryStatus>(initialStatus);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const updateStatus = (next: InquiryStatus) => {
    const previous = current;
    setCurrent(next);
    setMessage(null);
    startTransition(async () => {
      try {
        if (kind === "custom") {
          await setCakeInquiryStatus(id, next);
        } else {
          await setWeddingInquiryStatus(id, next);
        }
        setMessage("Saved");
      } catch (err) {
        setCurrent(previous);
        setMessage(err instanceof Error ? err.message : "Could not save");
      }
    });
  };

  return (
    <div className="grid gap-2">
      <span
        className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ${inquiryStatusBadgeClass(current)}`}
      >
        {inquiryStatusLabel(current)}
      </span>
      <select
        value={current}
        disabled={pending}
        onChange={(event) => {
          const next = event.target.value;
          if (isInquiryStatus(next)) updateStatus(next);
        }}
        className="min-h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-950 outline-none transition-colors focus:border-blue-600 focus:ring-1 focus:ring-blue-600 disabled:opacity-60"
        aria-label="Inquiry status"
      >
        {INQUIRY_STATUSES.map((option) => (
          <option key={option} value={option}>
            {inquiryStatusLabel(option)}
          </option>
        ))}
      </select>
      {message && (
        <p className="text-xs font-medium text-slate-500" aria-live="polite">
          {message}
        </p>
      )}
    </div>
  );
}
