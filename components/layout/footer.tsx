
import Link from "next/link";
import { BrandLogo } from "@/components/branding/brand-logo";
import { CurrentYear } from "@/components/layout/current-year";

export function SiteFooter() {
  return (
    <footer id="visit" className="border-t border-white/10 bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2">
        <div className="space-y-4">
          <BrandLogo />
          <p className="max-w-sm text-sm leading-6 text-foreground/60">
            Your night. Your lanes. Your rules.
            Great games, good company and a little friendly competition.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-cyan">
            READY WHEN YOU ARE
          </p>

          <Link
            href="#packages"
            className="font-heading text-2xl font-bold text-brand-pink transition-colors hover:text-brand-cyan"
          >
            LET'S PLAY →
          </Link>

          <p className="text-xs text-foreground/40">
            © <CurrentYear /> Spare Time. Fictional venue.
          </p>
        </div>
      </div>
    </footer>
  );
}



