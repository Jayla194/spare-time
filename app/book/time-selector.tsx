"use client";

import { availableTimes } from "@/data/availability";
import { useBookingStore } from "@/stores/booking-store";
import { useState, useEffect } from "react";

export function TimeSelector() {
    const [showAll, setShowAll] = useState(true);
    const visibleTimes = showAll ? availableTimes : availableTimes.slice(0, 8);


    const booking = useBookingStore((state) => state.booking);
    const setTime = useBookingStore((state) => state.setTime);

    return (
        <section className="border border-white/10 bg-card p-4 sm:p-5">
            <h2 className="mb-4 font-heading text-xl font-bold sm:text-2xl">
                Pick your time
            </h2>

            {!booking.date ? (
                <p className="text-sm text-foreground/60">
                    Please select a date first to see available times.
                </p>
            ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 xl:grid-cols-8">
                    {visibleTimes.map((time) => (
                        <button
                            key={time}
                            type="button"
                            onClick={() => setTime(time)}
                            aria-pressed={booking.time === time}
                            className={`border p-2.5 text-sm transition-colors sm:p-3 ${
                                booking.time === time
                                    ? "border-brand-red bg-brand-red/15 text-brand-red"
                                    : "border-white/10 bg-card hover:border-brand-red/50"
                            }`}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            )}

            {booking.date && availableTimes.length > 8 && (
                <button
                    type="button"
                    onClick={() => setShowAll(!showAll)}
                    className="mt-4 text-sm font-semibold text-brand-red hover:text-brand-red/80"
                >
                    {showAll ? "Show fewer times \u2191" : "Show all times \u2193"}
                </button>
            )}
        </section>
    );
}
