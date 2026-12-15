import Link from "next/link";
import type { Package } from "@/types/package";

type PackageCardProps = {
  package: Package;
};

export function PackageCard({ package: pkg }: PackageCardProps) {
  return (
    <article className="flex h-full flex-col border border-white/10 bg-card p-6 transition-colors hover:border-brand-pink/60">
      <div className="mb-6">
        <p className="text-sm font-semibold text-brand-cyan">
          {pkg.tagline}
        </p>

        <h2 className="mt-2 font-heading text-3xl font-bold">
          {pkg.name}
        </h2>

        <p className="mt-3 text-sm leading-6 text-foreground/60">
          {pkg.description}
        </p>
      </div>

      <div className="mb-6">
        <p className="font-heading text-4xl font-bold text-brand-pink">
          £{pkg.pricePerPlayer}
          <span className="ml-1 text-sm font-normal text-foreground/60">
            / person
          </span>
        </p>
        <p className="mt-2 text-sm text-foreground/60">
          {pkg.includedGames} {pkg.includedGames === 1 ? "game" : "games"} included
        </p>
      </div>

      <div className="mb-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-brand-cyan">
          PACKAGE INCLUDES
        </p>

        <ul className="space-y-2 text-sm text-foreground/75">
          {pkg.features.map((feature) => (
            <li key={feature}>✓ {feature}</li>
          ))}
        </ul>
      </div>

      <Link
        href={`/packages/${pkg.slug}`}
        className="mt-auto border border-brand-pink px-5 py-3 text-center text-sm font-bold text-brand-pink transition-colors hover:bg-brand-pink hover:text-white"
      >
        VIEW PACKAGE →
      </Link>
    </article>
  );
}
