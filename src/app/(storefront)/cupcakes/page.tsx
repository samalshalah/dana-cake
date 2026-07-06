import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Cupcakes in Leesburg VA | Dana's Cake Shoppe" },
  description:
    "Order cupcakes and seasonal cupcake boxes from Dana's Cake Shoppe in Leesburg, VA.",
  alternates: { canonical: "/cupcakes" },
};

export default function CupcakesPage() {
  return (
    <section className="bg-background py-14">
      <div className="container mx-auto max-w-4xl px-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
          Cupcakes
        </p>
        <h1 className="text-4xl font-bold text-foreground md:text-6xl">
          Cupcakes, mini sweets, and celebration boxes
        </h1>
        <p className="mt-5 leading-8 text-muted-foreground">
          Keep simple cupcake and dessert box preorders in regular checkout, or
          request a quote for larger party displays and custom colors.
        </p>
        <Link className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground" href="/shop?category=Cupcakes">
          Browse Cupcakes
        </Link>
      </div>
    </section>
  );
}
