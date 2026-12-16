import { SiteHeader } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/footer";
import {BookingForm} from "@/app/book/booking-form";

export default function BookingPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen w-full max-w-none px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 sm:mb-12">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-lime">
                YOUR NIGHT STARTS HERE
            </p>
            <h1 className="font-heading text-4xl font-bold sm:text-6xl">
                BOOK YOUR LANE
            </h1>
            <p className="mt-4 text-foreground/60">
            Choose your experience, select a time and get ready to play!</p>

        </div>
        <BookingForm />
      </main>
      <SiteFooter />
    </>
  );
}
