import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Birthday Parties & Classes | Dana's Cake Shoppe" },
  description:
    "Plan birthday parties, decorating classes, and group dessert experiences with Dana's Cake Shoppe.",
  alternates: { canonical: "/parties-classes" },
};

export default function PartiesClassesPage() {
  return (
    <section className="bg-background py-14">
      <div className="container mx-auto max-w-4xl px-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-accent">
          Parties / Classes
        </p>
        <h1 className="text-4xl font-bold text-foreground md:text-6xl">
          Birthday parties, decorating classes, and sweet group experiences
        </h1>
        <p className="mt-5 leading-8 text-muted-foreground">
          The platform is ready for admin-managed party packages, class listings,
          seasonal workshops, and inquiry-based scheduling.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="rounded-full bg-accent px-6 py-3 font-bold text-accent-foreground" href="/custom-cake-inquiry">
            Ask About a Party
          </Link>
          <Link className="rounded-full border border-border px-6 py-3 font-bold text-foreground" href="/shop">
            Browse Sweets
          </Link>
        </div>
      </div>
    </section>
  );
}
