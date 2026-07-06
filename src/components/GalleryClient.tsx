"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GALLERY_IMAGES,
  GALLERY_OCCASIONS,
  GALLERY_STYLES,
  type GalleryImage,
} from "@/lib/gallery-assets";

const ALL = "All";

export function GalleryClient() {
  const [occasion, setOccasion] = useState(ALL);
  const [style, setStyle] = useState(ALL);

  const filtered = useMemo(() => {
    return GALLERY_IMAGES.filter((image) => {
      const matchesOccasion = occasion === ALL || image.occasion === occasion;
      const matchesStyle = style === ALL || image.style === style;
      return matchesOccasion && matchesStyle;
    });
  }, [occasion, style]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-lg border border-border bg-card/70 p-4 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-4 sm:grid-cols-2">
          <FilterSelect
            label="Occasion"
            value={occasion}
            options={[ALL, ...GALLERY_OCCASIONS]}
            onChange={setOccasion}
          />
          <FilterSelect
            label="Style"
            value={style}
            options={[ALL, ...GALLERY_STYLES]}
            onChange={setStyle}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setOccasion(ALL);
            setStyle(ALL);
          }}
          className="min-h-11 rounded-full border border-border px-5 text-sm font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          Reset
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-muted-foreground">
          {filtered.length} design{filtered.length === 1 ? "" : "s"}
        </p>
        <Link
          href="/custom-cake-inquiry"
          className="text-sm font-bold text-accent hover:text-accent/80"
        >
          Start a custom request
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((image) => (
          <GalleryCard key={image.slug} image={image} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-lg border border-border bg-card p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground">No matching cakes yet</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Try a different occasion or style, or send inspiration through the custom
            cake request form.
          </p>
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-foreground">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 rounded-lg border border-border bg-background px-3 text-sm font-semibold text-foreground outline-none transition-colors focus:border-accent"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function GalleryCard({ image }: { image: GalleryImage }) {
  return (
    <article className="overflow-hidden rounded-lg border border-border bg-card">
      <div className="relative aspect-[4/5] bg-muted sm:aspect-[4/3]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">
            {image.occasion}
          </span>
          <span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-muted-foreground">
            {image.style}
          </span>
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">{image.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{image.productType}</p>
        </div>
      </div>
    </article>
  );
}
