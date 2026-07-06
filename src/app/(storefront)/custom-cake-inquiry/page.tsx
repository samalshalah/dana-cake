import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CakeInquiryForm } from "@/components/CakeInquiryForm";
import { GALLERY_IMAGES } from "@/lib/gallery-assets";

const heroImage = GALLERY_IMAGES.find((image) => image.slug === "lavender-celebration-cake")!;

export const metadata: Metadata = {
  title: { absolute: "Custom Cake Request | Dana's Cake Shoppe" },
  description:
    "Request a custom cake quote from Dana's Cake Shoppe in Leesburg, VA.",
  alternates: { canonical: "/custom-cake-inquiry" },
};

export default function CustomCakeInquiryPage() {
  return (
    <>
      <section className="border-b border-border/50 bg-card pt-28">
        <div className="container mx-auto grid gap-8 px-4 pb-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="max-w-3xl pb-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
              Custom Cakes
            </p>
            <h1 className="text-4xl font-bold text-foreground md:text-6xl">
              Request a custom cake quote
            </h1>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              Share the date, guest count, flavor direction, design style, budget,
              and pickup or delivery details so the bakery team can prepare a quote.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/gallery"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-bold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                View Inspiration
              </Link>
              <Link
                href="/menu"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Browse Menu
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
              What Happens Next
            </p>
            <h2 className="mt-2 text-3xl font-bold text-foreground">A clear quote path</h2>
            <div className="mt-5 grid gap-3 text-sm leading-6 text-muted-foreground">
              <p>New requests are reviewed for date availability and design scope.</p>
              <p>The team follows up with questions, pricing, and deposit details.</p>
              <p>Delivery requests should include the venue or full address.</p>
            </div>
          </aside>
          <CakeInquiryForm />
        </div>
      </section>
    </>
  );
}
