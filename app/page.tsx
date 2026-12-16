
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">

        {/* HERO */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-15 lg:grid-cols-2 lg:py-28">

          <div className="space-y-8">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-brand-lime">
              <span className="h-2 w-2 rounded-full bg-brand-red" />
              Your next night out starts here
            </p>

            <h1 className="font-heading text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              LESS
              <br />
              <span className="text-brand-red">SCROLLING.</span>
              <br />
              MORE
              <br />
              <span className="neon-text">BOWLING.</span>
            </h1>

            <p className="max-w-md text-lg leading-8 text-foreground/70">
              Grab your friends, pick your lane and find out who's
              the best player. Good games, great company and
              questionable bowling skills.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="book"
                className="arcade-button bg-brand-red px-8 py-4 font-bold text-white shadow-[0_0_24px_rgba(255,49,90,0.2)] hover:bg-brand-red/80"
              >
                BOOK YOUR LANE →
              </Link>

              <Link
                href="experiences"
                className="font-bold text-brand-lime transition-colors hover:text-white"
              >
                Explore the fun →
              </Link>
            </div>
          </div>

          {/* BOWLING GRAPHIC */}
          <div className="relative flex aspect-square w-full items-center justify-center">

            <div className="absolute h-[75%] w-[75%] rounded-full border-[18px] border-brand-red/10" />

            <div className="neon-ring relative flex h-64 w-64 items-center justify-center rounded-full border-4 border-brand-red bg-card sm:h-80 sm:w-80">

              {/* Bowling ball finger holes */}
              <div className="absolute left-35 top-13 h-5 w-5 rounded-full bg-background" />
              <div className="absolute left-45 top-[17%] h-5 w-5 rounded-full bg-background" />
              <div className="absolute left-40 top-20 h-5 w-5 rounded-full bg-background" />

              <span className="relative z-10 rotate-[-12deg] font-heading text-4xl font-bold text-brand-lime sm:text-5xl">
                STRIKE!
              </span>
            </div>

            <span className="absolute right-[8%] top-[15%] font-heading text-6xl text-brand-lime">
              ✳
            </span>

            <span className="absolute bottom-[15%] left-[8%] font-heading text-5xl text-brand-lime">
              +
            </span>
          </div>
        </section>

       {/* BRAND STRIP */}
<div className="overflow-hidden border-y-2 border-background bg-brand-lime py-4 text-background">
  <div className="animate-marquee flex w-max whitespace-nowrap font-bold uppercase tracking-widest">
    {[1, 2, 3, 4, 5].map((item) => (
      <div key={item} className="flex shrink-0 items-center px-8">
        BOWL <span className="mx-4">•</span>
        PLAY <span className="mx-4">•</span>
        COMPETE <span className="mx-4">•</span>
        REPEAT <span className="mx-4">•</span>
      </div>
    ))}
  </div>
</div>

        {/* EXPERIENCES */}
        <section
          id="experiences"
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <div className="mb-12 max-w-xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-brand-lime">
              More than just a game
            </p>

            <h2 className="font-heading text-5xl font-bold sm:text-6xl">
              PICK YOUR{" "}
              <span className="text-brand-red">PLAYGROUND.</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            {/* BOWLING */}
            <article className="experience-card experience-card--bowling group overflow-hidden border border-white/10 bg-card">

              <div className="h-56 overflow-hidden bg-background">
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-red/20 to-background">
                  <span className="font-heading text-7xl font-bold text-brand-red transition-transform duration-300 group-hover:scale-110">
                    STRIKE!
                  </span>
                </div>
              </div>

              <div className="space-y-4 p-8">
                <h3 className="font-heading text-4xl font-bold">
                  Bowling
                </h3>

                <p className="max-w-md leading-7 text-foreground/65">
                  Take your shot. Challenge your friends and see
                  who can get the most strikes. Whether you're a
                  seasoned pro or a complete beginner, there's a
                  lane waiting for you.
                </p>

                <Link
                  href="/packages"
                  className="inline-block pt-2 font-bold text-brand-red transition-colors hover:text-white"
                >
                  FIND YOUR LANE <span className="card-arrow">→</span>
                </Link>
              </div>
            </article>

            {/* ARCADE */}
            <article className="experience-card experience-card--arcade group overflow-hidden border border-white/10 bg-card">

              <div className="h-56 overflow-hidden bg-background">
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-lime/20 to-background">
                  <span className="font-heading text-7xl font-bold text-brand-lime transition-transform duration-300 group-hover:scale-110">
                    GAME ON!
                  </span>
                </div>
              </div>

              <div className="space-y-4 p-8">
                <h3 className="font-heading text-4xl font-bold">
                  Arcade
                </h3>

                <p className="max-w-md leading-7 text-foreground/65">
                  Beat your high score, challenge your friends
                  and settle those rivalries. From classic arcade
                  favourites to the latest games, the competition
                  doesn't stop at the lanes.
                </p>

                <Link
                  href="/experiences"
                  className="inline-block pt-2 font-bold text-brand-lime transition-colors hover:text-white"
                >
                  EXPLORE THE ARCADE <span className="card-arrow">→</span>
                </Link>
              </div>
            </article>

          </div>
        </section>

        {/* PACKAGES */}
        <section
          id="packages"
          className="border-y border-white/10 bg-card px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">

            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">

              <div className="max-w-xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-wider text-brand-lime">
                  Your night, your way
                </p>

                <h2 className="font-heading text-5xl font-bold sm:text-6xl">
                  READY TO
                  <span className="text-brand-red"> PLAY?</span>
                </h2>

                <p className="mt-5 max-w-md leading-7 text-foreground/65">
                  Whether it's a quick game or a full night out,
                  there's a package for your crew.
                </p>
              </div>

              <Link
                href="/packages"
                className="border-2 border-brand-lime px-8 py-4 font-bold text-brand-lime transition-colors hover:bg-brand-lime hover:text-background"
              >
                VIEW ALL PACKAGES →
              </Link>
            </div>

            <div className="mt-16 border-l-4 border-brand-red pl-6">
              <p className="font-heading text-2xl font-semibold sm:text-3xl">
                The best nights aren't planned. They're booked.
              </p>
              <p className="mt-2 text-sm text-foreground/50">
                Good games. Great company. Questionable bowling skills.
              </p>
            </div>

          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
