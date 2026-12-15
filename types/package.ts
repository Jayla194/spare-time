export type Package = {
    slug: string;
    name: string;
    tagline: string;
    description: string;
    pricePerPlayer: number;
    includedGames: number;
    minPlayers: number;
    maxPlayers: number;
    features: string[];
};