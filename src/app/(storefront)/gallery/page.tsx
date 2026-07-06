import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GalleryClient } from "@/components/GalleryClient";
import { GALLERY_IMAGES } from "@/lib/gallery-assets";

const heroImage = GALLERY_IMAGES.find((image) => image.slug === "champagne-rose-wedding-cake")!;

export const metadata: Metadata = {
  title: { absolute: "Cake Gallery | Dana's Cake Shoppe" },
  description:
    "View cake, cupcake, dessert table, and wedding cake inspiration from Dana's Cake Shoppe in Leesburg, VA.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-border/50 bg-card pt-28">
        <div className="container mx-auto grid gap-8 px-4 pb-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="max-w-3xl pb-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
              Gallery
            </p>
            <h1 className="text-4xl font-bold text-foreground md:text-6xl">
              Cake and dessert inspiration
            </h1>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              Filter Dana's Cake Shoppe designs by occasion and style, then send the
              references you love with a custom cake or wedding inquiry.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/custom-cake-inquiry"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-bold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Start a Custom Request
              </Link>
              <Link
                href="/wedding-inquiry"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Wedding Inquiry
              </Link>
            </div>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-lg border border-border bg-muted md:min-h-[420px]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <GalleryClient />
        </div>
      </section>
    </>
  );
}
