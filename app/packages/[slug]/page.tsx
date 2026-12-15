import Link from "next/link";
import {notFound} from "next/navigation";
import {packages} from "@/data/packages";
import {SiteHeader} from "@/components/layout/header";
import {SiteFooter} from "@/components/layout/footer";

type PackagePageProps = {
    params:Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return packages.map(({ slug }) => ({ slug }));
}

export default async function PackagePage({ params }: PackagePageProps) {
    const { slug } = await params;
    const selectedPackage = packages.find((pkg) => pkg.slug === slug);

    if (!selectedPackage) {
        notFound();
    }

    return (
        <>
            <SiteHeader />
             <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-20">
        <Link
          href="/packages"
          className="text-sm font-semibold text-brand-cyan hover:text-brand-pink"
        >
          ← BACK TO PACKAGES
        </Link>

        <section className="mt-12 border border-white/10 bg-card p-8 sm:p-12">
          <p className="font-semibold text-brand-cyan">
            {selectedPackage.tagline}
          </p>

          <h1 className="mt-3 font-heading text-5xl font-bold sm:text-6xl">
            {selectedPackage.name}
          </h1>

          <p className="mt-6 max-w-2xl leading-7 text-foreground/60">
            {selectedPackage.description}
          </p>

          <div className="my-10 border-y border-white/10 py-8">
            <p className="font-heading text-5xl font-bold text-brand-pink">
              £{selectedPackage.pricePerPlayer}
              <span className="ml-2 text-base font-normal text-foreground/60">
                per person
              </span>
            </p>

            <p className="mt-3 text-sm text-foreground/60">
              {selectedPackage.includedGames} games included
            </p>

            <p className="mt-2 text-sm text-foreground/60">
              {selectedPackage.minPlayers}–{selectedPackage.maxPlayers} players
            </p>
          </div>

          <h2 className="font-heading text-2xl font-bold">
            WHAT'S INCLUDED
          </h2>

          <ul className="mt-5 space-y-3">
            {selectedPackage.features.map((feature) => (
              <li key={feature} className="text-foreground/75">
                <span className="mr-3 text-brand-cyan">✓</span>
                {feature}
              </li>
            ))}
          </ul>

          <Link
            href={`/book?package=${selectedPackage.slug}`}
            className="mt-10 inline-flex bg-brand-pink px-8 py-4 font-bold text-white transition-colors hover:bg-brand-violet"
          >
            CONTINUE TO BOOKING →
          </Link>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
