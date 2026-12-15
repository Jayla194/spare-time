
import Link from "next/link";
import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">

        {/* HERO */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">

          <div className="space-y-8">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-brand-cyan">
              <span className="h-2 w-2 rounded-full bg-brand-pink" />
              Your next night out starts here
            </p>

            <h1 className="font-heading text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
              LESS
              <br />
              <span className="text-brand-pink">SCROLLING.</span>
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
                href="#packages"
                className="bg-brand-pink px-8 py-4 font-bold text-white transition-colors hover:bg-brand-pink/80"
              >
                BOOK YOUR LANE →
              </Link>

              <Link
                href="#experiences"
                className="font-bold text-brand-cyan transition-colors hover:text-white"
              >
                Explore the fun →
              </Link>
            </div>
          </div>

          {/* BOWLING GRAPHIC */}
          <div className="relative flex aspect-square w-full items-center justify-center">

            <div className="absolute h-[75%] w-[75%] rounded-full border-[18px] border-brand-pink/10" />

            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-[5px] border-brand-pink bg-card shadow-[0_0_45px_rgba(247,37,133,0.25)] sm:h-80 sm:w-80">

              {/* Bowling ball finger holes */}
              <div className="absolute left-35 top-13 h-5 w-5 rounded-full bg-background" />
              <div className="absolute left-45 top-[17%] h-5 w-5 rounded-full bg-background" />
              <div className="absolute left-40 top-20 h-5 w-5 rounded-full bg-background" />

              <span className="relative z-10 rotate-[-12deg] font-heading text-4xl font-bold text-brand-cyan sm:text-5xl">
                STRIKE!
              </span>
            </div>

            <span className="absolute right-[8%] top-[15%] font-heading text-6xl text-brand-yellow">
              ✳
            </span>

            <span className="absolute bottom-[15%] left-[8%] font-heading text-5xl text-brand-cyan">
              +
            </span>
          </div>
        </section>

        {/* BRAND STRIP */}
        <div className="border-y-2 border-background bg-brand-yellow py-4 text-center font-bold uppercase tracking-widest text-background">
          BOWL • PLAY • COMPETE • REPEAT • BOWL • PLAY • COMPETE • REPEAT
        </div>

        {/* EXPERIENCES */}
        <section
          id="experiences"
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <div className="mb-12 max-w-xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-brand-cyan">
              More than just a game
            </p>

            <h2 className="font-heading text-5xl font-bold sm:text-6xl">
              PICK YOUR{" "}
              <span className="text-brand-pink">PLAYGROUND.</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            {/* BOWLING */}
            <article className="group overflow-hidden border border-white/10 bg-card transition-colors hover:border-brand-pink/70">

              <div className="h-56 overflow-hidden bg-background">
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-pink/20 to-background">
                  <span className="font-heading text-7xl font-bold text-brand-pink transition-transform duration-300 group-hover:scale-110">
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
                  className="inline-block pt-2 font-bold text-brand-pink transition-colors hover:text-white"
                >
                  FIND YOUR LANE →
                </Link>
              </div>
            </article>

            {/* ARCADE */}
            <article className="group overflow-hidden border border-white/10 bg-card transition-colors hover:border-brand-cyan/70">

              <div className="h-56 overflow-hidden bg-background">
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-cyan/20 to-background">
                  <span className="font-heading text-7xl font-bold text-brand-cyan transition-transform duration-300 group-hover:scale-110">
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
                  href="/packages"
                  className="inline-block pt-2 font-bold text-brand-cyan transition-colors hover:text-white"
                >
                  EXPLORE THE ARCADE →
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
                <p className="mb-3 text-sm font-bold uppercase tracking-wider text-brand-cyan">
                  Your night, your way
                </p>

                <h2 className="font-heading text-5xl font-bold sm:text-6xl">
                  READY TO
                  <span className="text-brand-pink"> PLAY?</span>
                </h2>

                <p className="mt-5 max-w-md leading-7 text-foreground/65">
                  Whether it's a quick game or a full night out,
                  there's a package for your crew.
                </p>
              </div>

              <Link
                href="/packages"
                className="border-2 border-brand-cyan px-8 py-4 font-bold text-brand-cyan transition-colors hover:bg-brand-cyan hover:text-background"
              >
                VIEW ALL PACKAGES →
              </Link>
            </div>

            <div className="mt-16 border-l-4 border-brand-pink pl-6">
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
