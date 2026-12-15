import Link from "next/link";

type BrandLogoProps = {
  className?: string;
};

export function BrandLogo({className = ""}: BrandLogoProps) {
    return(
        <Link href="/" aria-label="Spare Time Home" className={`inline-flex flex-col leading-none ${className}`}>
            <span className="font-heading text-3xl font-bold tracking-tight">
                SPARE<span className="text-brand-pink">TIME </span>
            </span>
            <span className="mt-1 text[9px] font-bold uppercase trackig-[0.3em] text-brand cyan">
                Bowling • Food • Arcade
            </span>
        </Link>
    );
}