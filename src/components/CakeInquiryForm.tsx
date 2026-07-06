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

const eventTypes = [
  "Birthday",
  "Wedding shower",
  "Baby shower",
  "Corporate",
  "Anniversary",
  "Graduation",
  "Holiday",
  "Other",
];

const productTypes = [
  "Custom cake",
  "Cupcakes",
  "Dessert table",
  "Cake pops",
  "Sheet cake",
  "Mixed desserts",
];

const designStyles = [
  "Elegant floral",
  "Modern minimal",
  "Whimsical theme",
  "Buttercream texture",
  "Fresh fruit",
  "Classic piping",
  "Unsure",
];

const cakeFlavors = [
  "Vanilla bean",
  "Chocolate",
  "Red velvet",
  "Lemon",
  "Strawberry",
  "Almond",
  "Cookies and cream",
  "Tasting needed",
];

const fillings = [
  "Vanilla buttercream",
  "Chocolate ganache",
  "Cream cheese",
  "Strawberry preserves",
  "Lemon curd",
  "Raspberry",
  "Tasting needed",
];

export function CakeInquiryForm() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (form: FormData) => {
    setMessage(null);
    setError(null);
    startTransition(async () => {
      const guestCount = text(form, "guestCount");
      const payload = {
        customerName: text(form, "customerName"),
        customerEmail: text(form, "customerEmail"),
        customerPhone: text(form, "customerPhone"),
        eventDate: text(form, "eventDate"),
        eventType: text(form, "eventType"),
        guestCount: guestCount ? Number(guestCount) : null,
        productType: text(form, "productType"),
        designStyle: text(form, "designStyle"),
        cakeFlavor: text(form, "cakeFlavor"),
        filling: text(form, "filling"),
        budget: text(form, "budget"),
        pickupOrDelivery: text(form, "pickupOrDelivery"),
        venueAddress: text(form, "venueAddress"),
        inspirationImageUrls: imageUrls(text(form, "inspirationImageUrls")),
        notes: text(form, "notes"),
      };

      const res = await fetch("/api/inquiries/cake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || "Could not send inquiry.");
        return;
      }
      setMessage("Thanks. The bakery team will review your request and follow up.");
    });
  };

  return (
    <form action={onSubmit} className="space-y-5">
      <FormSection eyebrow="Step 1" title="Event Details">
        <div className="grid gap-4 md:grid-cols-2">
          <Field name="customerName" label="Customer name" required />
          <Field name="customerEmail" label="Email" type="email" required />
          <Field name="customerPhone" label="Phone" required />
          <Field name="eventDate" label="Event date" type="date" required />
          <SelectField name="eventType" label="Event type" options={eventTypes} required />
          <Field name="guestCount" label="Guest count" type="number" min="1" />
        </div>
      </FormSection>

      <FormSection eyebrow="Step 2" title="Cake Direction">
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField name="productType" label="Product type" options={productTypes} required />
          <SelectField name="designStyle" label="Design style" options={designStyles} />
          <SelectField name="cakeFlavor" label="Cake flavor" options={cakeFlavors} />
          <SelectField name="filling" label="Filling" options={fillings} />
          <Field name="budget" label="Budget" placeholder="$150-$300" />
          <SelectField
            name="pickupOrDelivery"
            label="Pickup or delivery"
            options={["Pickup", "Delivery"]}
            required
          />
        </div>
        <Field
          name="venueAddress"
          label="Venue or delivery address"
          placeholder="Venue name and address, if delivery is needed"
        />
      </FormSection>

      <FormSection eyebrow="Step 3" title="Inspiration">
        <TextField
          name="inspirationImageUrls"
          label="Inspiration image links"
          placeholder="Paste share links, one per line"
          hint="Uploads are not enabled here yet; public links are supported."
        />
        <TextField
          name="notes"
          label="Notes"
          placeholder="Colors, theme, servings, allergies, timing, and any details that matter."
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
        Send Custom Cake Request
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
  placeholder,
  required,
  min,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  min?: string;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-foreground">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        min={min}
        className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent"
      />
    </label>
  );
}

function SelectField({
  name,
  label,
  options,
  required,
}: {
  name: string;
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-foreground">
      {label}
      <select
        name={name}
        required={required}
        defaultValue=""
        className="min-h-11 rounded-lg border border-border bg-background px-3 text-foreground outline-none transition-colors focus:border-accent"
      >
        <option value="" disabled>
          Select one
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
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
