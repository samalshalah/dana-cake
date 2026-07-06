import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Cakes in Leesburg VA | Dana's Cake Shoppe" },
  description:
    "Browse cakes, custom cakes, birthday cakes, and celebration desserts from Dana's Cake Shoppe in Leesburg, VA.",
  alternates: { canonical: "/cakes" },
};

export default function CakesPage() {
  return (
    <section className="bg-background py-14">
      <div className="container mx-auto max-w-4xl px-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
          Cakes
        </p>
        <h1 className="text-4xl font-bold text-foreground md:text-6xl">
          Cakes for birthdays, showers, parties, and everyday celebrations
        </h1>
        <p className="mt-5 leading-8 text-muted-foreground">
          Browse preorder cake options on the menu or send a custom request for
          themed designs, larger serving counts, and event-specific details.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground" href="/shop?category=Cakes">
            Browse Cakes
          </Link>
          <Link className="rounded-full border border-border px-6 py-3 font-bold text-foreground" href="/custom-cake-inquiry">
            Request Custom Cake
          </Link>
        </div>
      </div>
    </section>
  );
}
