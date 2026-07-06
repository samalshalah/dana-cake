import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WeddingInquiryForm } from "@/components/WeddingInquiryForm";
import { GALLERY_IMAGES } from "@/lib/gallery-assets";

const heroImage = GALLERY_IMAGES.find((image) => image.slug === "three-tier-reception-cake")!;

export const metadata: Metadata = {
  title: { absolute: "Wedding Cake Inquiry | Dana's Cake Shoppe" },
  description:
    "Request wedding cake, dessert table, and tasting information from Dana's Cake Shoppe in Leesburg, VA.",
  alternates: { canonical: "/wedding-inquiry" },
};

export default function WeddingInquiryPage() {
  return (
    <>
      <section className="border-b border-border/50 bg-card pt-28">
        <div className="container mx-auto grid gap-8 px-4 pb-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="max-w-3xl pb-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
              Wedding Cakes
            </p>
            <h1 className="text-4xl font-bold text-foreground md:text-6xl">
              Wedding cake and tasting inquiry
            </h1>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              Tell us about your date, venue, guest count, tasting preferences, and
              dessert table ideas for a polished wedding proposal.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/gallery"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-bold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                View Wedding Gallery
              </Link>
              <Link
                href="/menu"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Explore Desserts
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
        <div className="container mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[0.38fr_0.62fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">
              Tastings and Details
            </p>
            <h2 className="mt-2 text-3xl font-bold text-foreground">Designed for the day</h2>
            <div className="mt-5 grid gap-3 text-sm leading-6 text-muted-foreground">
              <p>Wedding inquiries are reviewed for availability and venue logistics.</p>
              <p>Tasting requests are handled after the team confirms the date window.</p>
              <p>Include dessert table ideas if you want cupcakes, cake pops, or sweets.</p>
            </div>
          </aside>
          <WeddingInquiryForm />
        </div>
      </section>
    </>
  );
}
