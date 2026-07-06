"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";

function text(form: FormData, key: string): string {
  return String(form.get(key) ?? "").trim();
}

function imageUrls(value: string): string[] {
  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function WeddingInquiryForm() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (form: FormData) => {
    setMessage(null);
    setError(null);
    startTransition(async () => {
      const guestCount = text(form, "guestCount");
      const payload = {
        partner1Name: text(form, "partner1Name"),
        partner2Name: text(form, "partner2Name"),
        email: text(form, "email"),
        phone: text(form, "phone"),
        weddingDate: text(form, "weddingDate"),
        venueName: text(form, "venueName"),
        venueAddress: text(form, "venueAddress"),
        guestCount: guestCount ? Number(guestCount) : null,
        desiredDesserts: text(form, "desiredDesserts"),
        tastingRequested: form.get("tastingRequested") === "on",
        inspirationImageUrls: imageUrls(text(form, "inspirationImageUrls")),
        notes: text(form, "notes"),
      };

      const res = await fetch("/api/inquiries/wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || "Could not send inquiry.");
        return;
      }
      setMessage("Thanks. The bakery team will review your wedding request and follow up.");
    });
  };

  return (
    <form action={onSubmit} className="space-y-5">
      <FormSection eyebrow="Step 1" title="Couple and Date">
        <div className="grid gap-4 md:grid-cols-2">
          <Field name="partner1Name" label="Partner 1 name" required />
          <Field name="partner2Name" label="Partner 2 name" />
          <Field name="email" label="Email" type="email" required />
          <Field name="phone" label="Phone" required />
          <Field name="weddingDate" label="Wedding date" type="date" required />
          <Field name="guestCount" label="Guest count" type="number" min="1" />
        </div>
      </FormSection>

      <FormSection eyebrow="Step 2" title="Venue and Desserts">
        <div className="grid gap-4 md:grid-cols-2">
          <Field name="venueName" label="Venue name" />
          <Field name="venueAddress" label="Venue address" />
        </div>
        <TextField
          name="desiredDesserts"
          label="Desired desserts"
          placeholder="Wedding cake, cupcakes, dessert table, cake pops, mini desserts, or anything else you are considering."
        />
        <label className="flex min-h-11 items-center gap-3 rounded-lg border border-border bg-background px-3 text-sm font-semibold text-foreground">
          <input name="tastingRequested" type="checkbox" className="h-4 w-4 accent-accent" />
          Tasting requested
        </label>
      </FormSection>

      <FormSection eyebrow="Step 3" title="Design Notes">
        <TextField
          name="inspirationImageUrls"
          label="Inspiration image links"
          placeholder="Paste share links, one per line"
          hint="Uploads are not enabled here yet; public links are supported."
        />
        <TextField
          name="notes"
          label="Notes"
          placeholder="Style, flavors, venue timing, delivery needs, and dessert table ideas."
        />
      </FormSection>

      {error && <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
      {message && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-60 sm:w-auto"
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" />}
        Send Wedding Inquiry
      </button>
    </form>
  );
}

function FormSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 rounded-lg border border-border bg-card/70 p-4 sm:p-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-bold text-foreground">{title}</h2>
      </div>
      <div className="grid gap-4">{children}</div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  min,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  min?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-foreground">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        min={min}
        className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground outline-none transition-colors focus:border-accent"
      />
    </label>
  );
}

function TextField({
  name,
  label,
  placeholder,
  hint,
}: {
  name: string;
  label: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-foreground">
      {label}
      <textarea
        name={name}
        rows={4}
        placeholder={placeholder}
        className="rounded-lg border border-border bg-background px-3 py-2.5 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent"
      />
      {hint && <span className="text-xs font-medium text-muted-foreground">{hint}</span>}
    </label>
  );
}
