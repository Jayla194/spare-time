
"use client";

import { useEffect, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { useBookingStore } from "@/stores/booking-store";
import { getDatePriceAdjustment } from "@/lib/pricing";
import { packages } from "@/data/packages";
import { format, startOfDay, startOfMonth } from "date-fns";

export function BookingCalendar() {
  const booking = useBookingStore((state) => state.booking);
  const setDate = useBookingStore((state) => state.setDate);

  const selectPackage = packages.find(
    (pkg) => pkg.slug === booking.packageSlug
  );

  // Set today's date after the component mounts
  const [today, setToday] = useState<Date | undefined>();
  const [month, setMonth] = useState<Date | undefined>();

  useEffect(() => {
    const currentDate = new Date();

    setToday(startOfDay(currentDate));
    setMonth(startOfMonth(currentDate));
  }, []);

  // Convert the stored date into a Date object
  const selectDate = booking.date
    ? new Date(`${booking.date}T12:00:00`)
    : undefined;

  function handleSelectDate(date: Date | undefined) {
    if (!date) return;
    setDate(format(date, "yyyy-MM-dd"));
  }

  // Calculate the selected date's price per person
  const selectedPrice =
    selectPackage && booking.date
      ? selectPackage.pricePerPlayer +
        getDatePriceAdjustment(booking.date)
      : undefined;

  return (
    <section className="w-full min-w-0">
      <div className="border border-white/10 bg-card p-4">
        <h2 className="mb-3 font-heading text-xl font-bold">
          PICK YOUR DATE
        </h2>

        {/* Compact calendar */}
        <div className="flex justify-center">
          {today && month ? (
            <Calendar
              mode="single"
              selected={selectDate}
              onSelect={handleSelectDate}
              month={month}
              onMonthChange={setMonth}
              today={today}
              disabled={(date) => date < today}
              modifiers={{
                discounted: (date) => date.getDay() === 3,
                peak: (date) =>
                  date.getDay() === 5 ||
                  date.getDay() === 6 ||
                  date.getDay() === 0,
              }}
              modifiersClassNames={{
                discounted: "text-brand-lime",
                peak: "text-brand-red",
              }}
              className="mx-auto [--cell-size:2.25rem]"
            />
          ) : (
            <div className="h-[280px]" />
          )}
        </div>

        {/* Selected date and price */}
        <div className="mt-3 border-t border-white/10 pt-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-foreground/50">
            Your selection
          </p>

          {selectDate ? (
            <>
              <p className="mt-1 text-sm font-semibold">
                {format(selectDate, "EEE, MMM d, yyyy")}
              </p>

              {selectedPrice !== undefined ? (
                <div className="mt-2">
                  <p className="text-xs text-foreground/60">
                    Price per person
                  </p>
                  <p className="font-heading text-xl font-bold text-brand-red">
                    £{selectedPrice}
                  </p>
                </div>
              ) : (
                <p className="mt-1 text-xs text-foreground/60">
                  Select a package to see your price.
                </p>
              )}
            </>
          ) : (
            <p className="mt-1 text-xs text-foreground/60">
              Select a date to see your price.
            </p>
          )}
        </div>

        {/* Pricing legend */}
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2 border-t border-white/10 pt-3 text-[10px] text-foreground/60">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-brand-lime" />
            Wednesday discount
          </span>

          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-brand-red" />
            Weekend peak pricing
          </span>
        </div>
      </div>
    </section>
  );
}

