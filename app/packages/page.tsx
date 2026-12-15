import {packages} from "@/data/packages";
import {PackageCard} from "@/app/packages/package-card";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";

export default function PackagesPage(){
    return(
        <>
        <SiteHeader />
        <main className="mx-auto min-h-screen w-full max-w-7x1 px-6 py-20">
            <div className="mb-14 max-w-2x1">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-cyan">
                    FIND YOUR EXPERIENCE 
                </p>

                <h1 className="font-heading text-5xl font-bold sm:text-6xl">
                    CHOOSE YOUR <span className="text-brand-pink">PACKAGE</span>
                </h1>
                <p className="mt-5 leading-7 text-foreground/60">
                    Whether you're planning a casual game or a full night out, we've got something for everyone!
                    </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols3">
                {packages.map((pkg) => (
                    <PackageCard key={pkg.slug} package={pkg} />
                ))}
            </div>
        </main>
        <SiteFooter />
        </>
    );
}