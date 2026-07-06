import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Desserts in Leesburg VA | Dana's Cake Shoppe" },
  description:
    "Shop desserts, cake pops, cookies, chocolate-covered strawberries, and seasonal specials from Dana's Cake Shoppe.",
  alternates: { canonical: "/desserts" },
};

export default function DessertsPage() {
  return (
    <section className="bg-background py-14">
      <div className="container mx-auto max-w-4xl px-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
          Desserts
        </p>
        <h1 className="text-4xl font-bold text-foreground md:text-6xl">
          Dessert boxes, cake pops, cookies, and chocolate-covered strawberries
        </h1>
        <p className="mt-5 leading-8 text-muted-foreground">
          Dessert items are ideal for simple preorders, seasonal specials, party
          favors, and dessert table add-ons.
        </p>
        <Link className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground" href="/shop?category=Desserts">
          Browse Desserts
        </Link>
      </div>
    </section>
  );
}
