
"use client";

import { format } from "date-fns";
import { packages } from "@/data/packages";
import { useBookingStore } from "@/stores/booking-store";
import {
  calculatedBookingTotal,
  ADDITIONAL_GAME_PRICE,
  getDatePriceAdjustment,
} from "@/lib/pricing";
import { BookingCalendar } from "@/app/book/booking-calendar";
import { TimeSelector } from "@/app/book/time-selector";

export function BookingForm() {
  const booking = useBookingStore((state) => state.booking);

  const setPackage = useBookingStore((state) => state.setPackage);
  const setPlayers = useBookingStore((state) => state.setPlayers);
  const setAdditionalGames = useBookingStore(
    (state) => state.setAdditionalGames
  );

  const selectedPackage = packages.find(
    (pkg) => pkg.slug === booking.packageSlug
  );

  const total = calculatedBookingTotal(
    selectedPackage,
    booking.players,
    booking.additionalGames,
    booking.date
  );

  const selectedDate = booking.date
    ? new Date(`${booking.date}T12:00:00`)
    : undefined;

  const dateAdjustment = getDatePriceAdjustment(booking.date);

  const adjustedPrice = selectedPackage
    ? selectedPackage.pricePerPlayer + dateAdjustment
    : 0;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">

      {/* Main booking form */}
      <div className="min-w-0 space-y-7 rounded-2xl border border-white/10 bg-background/40 p-3 sm:p-5 lg:p-6">

        {/* Package selection */}
        <section>
          <h2 className="mb-4 font-heading text-xl font-bold sm:text-2xl">
            Choose your package
          </h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <button
                key={pkg.slug}
                type="button"
                onClick={() => setPackage(pkg.slug)}
                aria-pressed={booking.packageSlug === pkg.slug}
                className={`booking-card relative border p-4 text-left sm:p-5 ${
                  booking.packageSlug === pkg.slug
                    ? "booking-card--selected"
                    : "border-white/10 bg-card"
                }`}
              >
                {booking.packageSlug === pkg.slug && (
                  <span className="booking-check absolute right-4 top-4 flex size-6 items-center justify-center rounded-full bg-brand-red text-white">
                    ✓
                  </span>
                )}

                <h3 className="pr-8 font-heading text-lg font-bold sm:text-xl">
                  {pkg.name}
                </h3>

                <p className="mt-1 text-sm text-foreground/60">
                  {pkg.tagline}
                </p>

                <p className="mt-3 font-heading text-xl font-bold text-brand-red sm:text-2xl">
                  £{pkg.pricePerPlayer}
                  <span className="text-sm font-normal text-foreground/60">
                    {" "}per person
                  </span>
                </p>
              </button>
            ))}
          </div>
        </section>

        
{/* Game details */}
<section className="space-y-4">
  <h2 className="font-heading text-xl font-bold sm:text-2xl">
    Game Details
  </h2>

  <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">

    {/* Left column: controls and times */}
    <div className="min-w-0 space-y-5">

      {/* Player and additional game controls */}
      <div className="border border-white/10 bg-card p-4 sm:p-5">

        {/* Players */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold">Players</p>
            <p className="mt-1 text-sm text-foreground/60">
              Choose how many players will join you
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Remove player"
              disabled={!selectedPackage || booking.players <= selectedPackage.minPlayers}
              onClick={() => setPlayers(booking.players - 1)}
              className="flex size-9 items-center justify-center border border-white/10 text-xl disabled:opacity-30"
            >
              −
            </button>

            <span className="min-w-6 text-center text-xl font-bold">
              {booking.players}
            </span>

            <button
              type="button"
              aria-label="Add player"
              disabled={!selectedPackage || booking.players >= selectedPackage.maxPlayers}
              onClick={() => setPlayers(booking.players + 1)}
              className="flex size-9 items-center justify-center border border-white/10 text-xl disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>

        <div className="my-4 border-t border-white/10" />

        {/* Additional games */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold">Additional games</p>
            <p className="mt-1 text-sm text-foreground/60">
              £{ADDITIONAL_GAME_PRICE} per person, per game
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Remove additional game"
              disabled={booking.additionalGames === 0}
              onClick={() => setAdditionalGames(booking.additionalGames - 1)}
              className="flex size-9 items-center justify-center border border-white/10 text-xl disabled:opacity-30"
            >
              −
            </button>

            <span className="min-w-6 text-center text-xl font-bold">
              {booking.additionalGames}
            </span>

            <button
              type="button"
              aria-label="Add additional game"
              disabled={!selectedPackage}
              onClick={() => setAdditionalGames(booking.additionalGames + 1)}
              className="flex size-9 items-center justify-center border border-white/10 text-xl disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Time selection */}
      <TimeSelector />

    </div>

    {/* Right column: calendar */}
    <div className="min-w-0">
      <BookingCalendar />
    </div>

  </div>
</section>
</div>

      {/* Booking summary */}
      <aside className="h-fit border border-white/10 bg-card p-5 sm:p-6 lg:sticky lg:top-6">

        <h2 className="font-heading text-xl font-bold sm:text-2xl">
          BOOKING SUMMARY
        </h2>

        {selectedPackage ? (
          <div className="summary-update mt-6 space-y-4">

            {/* Package */}
            <div>
              <p className="font-bold">{selectedPackage.name}</p>
              <p className="text-sm text-foreground/60">
                £{adjustedPrice} per person
              </p>
            </div>

            {/* Booking details */}
            <div className="flex justify-between gap-4 text-sm">
              <span>Players</span>
              <span>{booking.players}</span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span>Games included</span>
              <span>{selectedPackage.includedGames} per person</span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span>Additional games</span>
              <span>{booking.additionalGames} per person</span>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3">

              {/* Date */}
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-foreground/60">Date</span>
                <span className="text-right">
                  {selectedDate
                    ? format(selectedDate, "EEE, d MMM yyyy")
                    : "Not selected"}
                </span>
              </div>

              {/* Time */}
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-foreground/60">Time</span>
                <span>
                  {booking.time || "Not selected"}
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold">Estimated total</span>

                <span className="font-heading text-2xl font-bold text-brand-red sm:text-3xl">
                  £{total.toFixed(2)}
                </span>
              </div>
            </div>

          </div>
        ) : (
          <p className="mt-4 text-sm text-foreground/60">
            Select a package to start building your booking.
          </p>
        )}
      </aside>
    </div>
  );
}
