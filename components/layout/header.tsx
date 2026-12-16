import Link from "next/link";
import {BrandLogo} from "@/components/branding/brand-logo";

const navigationLinks = [
    {label:"Experiences", href: "experiences"},
    {label:"Packages", href: "packages"},
    {label:"Find Us", href: "visit"},
];

export function SiteHeader(){
    return(
        <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-7x1 items-center justify-between px-6 py-4">
                <BrandLogo />
                <nav aria-label="Main navigation"
                className="hidden items-center gap-8 md:flex">
                    {navigationLinks.map((item) =>(
                        <Link key={item.label} href={item.href} className="text-sm font-semibold text-foreground/75 transition-colors hover:text-brand-lime">
                            {item.label}
                        </Link>
                    ))}
                </nav>
                <Link href="book" className="hidden rounded-full border-2 border-brand-red px-6 py-2.5 text-sm font-bold text-brand-red transition-all hover:bg-brand-red hover:text-white md:inline-flex">
                BOOK YOUR LANE  →</Link>

                <details className="relative md:hidden">
                    <summary className="cursor-pointer list-none rounded-full border border-brand-lime px-4 py-2 text-sm font-bold text-brand-lime">
                        Menu
                    </summary>
                    <nav aria-label="Mobile navigation" className="absolute right-0 top-14 flex w-52 flex-col gap-4 border border-white/10 bg-card p-5 shadow-xl">
                    {navigationLinks.map((item) => (
                        <Link key={item.label} href={item.href} className="font-semibold hover:text-brand-lime">
                            {item.label}
                        </Link>
                    ))}
                    <Link href="book" className="rounded-full border-2 border-brand-red px-6 py-2.5 text-sm font-bold text-brand-red transition-all hover:bg-brand-red hover:text-white">
                        BOOK YOUR LANE  →
                    </Link>
                    </nav>
                </details>
            </div>
        </header>
    )
}
