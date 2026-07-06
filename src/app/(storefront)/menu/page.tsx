import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GALLERY_IMAGES, MENU_FEATURE_CARDS } from "@/lib/gallery-assets";

const heroImage = GALLERY_IMAGES.find((image) => image.slug === "dessert-table-cupcakes")!;

export const metadata: Metadata = {
  title: { absolute: "Menu | Dana's Cake Shoppe" },
  description:
    "Explore cakes, cupcakes, desserts, cake pops, and seasonal specials from Dana's Cake Shoppe.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <section className="border-b border-border/50 bg-card pt-28">
        <div className="container mx-auto grid gap-8 px-4 pb-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="max-w-3xl pb-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
              Menu
            </p>
            <h1 className="text-4xl font-bold text-foreground md:text-6xl">
              Cakes, cupcakes, and celebration desserts
            </h1>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              Start with preorder-ready bakery favorites, or use the custom and
              wedding inquiry flows for quoted centerpiece designs.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/shop"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-bold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                Shop Available Items
              </Link>
              <Link
                href="/custom-cake-inquiry"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Request Custom Cake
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MENU_FEATURE_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-accent"
              >
                <div className="relative aspect-[4/3] bg-muted">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">
                    {card.eyebrow}
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-foreground">{card.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid gap-4 rounded-lg border border-border bg-card/70 p-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Need a quoted design?</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Custom cakes and wedding cakes are handled through inquiry forms so
                timing, servings, design work, and delivery can be reviewed first.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <Link
                href="/custom-cake-inquiry"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-bold text-accent-foreground"
              >
                Custom Request
              </Link>
              <Link
                href="/wedding-inquiry"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-bold text-foreground"
              >
                Wedding Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
