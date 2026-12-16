import { create } from "zustand";
import type {Booking } from "@/types/booking";

type BookingStore = {
    booking: Booking;

    setPackage: (slug: string) => void;
    setDate: (date: string) => void;
    setTime: (time: string) => void;
    setPlayers: (players: number) => void;
    setAdditionalGames: (additionalGames: number) => void;
    resetBooking: () => void;

};
// Blank template
const initialBooking: Booking = {
    packageSlug: null,
    date:null,
    time:null,
    players: 2,
    additionalGames: 0
};
// Creating the Zustand store for booking state
export const useBookingStore = create<BookingStore>((set)=> ({
    booking: initialBooking,
    setPackage: (slug) => set((state) => ({
        booking: {...state.booking, packageSlug: slug},
    })),
    setDate: (date) => set((state) => ({
        booking: {...state.booking, date},
    })),
    setTime: (time) => set((state) => ({
        booking: {...state.booking, time},
    })),
    setPlayers: (players) => set((state) => ({
        booking: {...state.booking, players},
    })),
    setAdditionalGames: (additionalGames) => set((state) => ({
        booking: {...state.booking, additionalGames},
    })),
    resetBooking: () => set({booking: initialBooking}),
    
}));