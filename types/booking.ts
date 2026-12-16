// The booking blueprint shape

export type Booking = {
    packageSlug: string | null;
    date: string | null;
    time: string | null;
    players: number;
    additionalGames: number;
};