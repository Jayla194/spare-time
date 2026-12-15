import type {Package} from '@/types/package';

export const packages: Package[] = [
  {
    slug: "classic",
    name: "The Classic",
    tagline: "Keep it simple.",
    description:
      "A great starting point for a casual bowling session with friends or family.",
    pricePerPlayer: 12,
    includedGames: 1,
    minPlayers: 2,
    maxPlayers: 6,
    features: [
      "One game of bowling",
      "Lane hire included",
      "Bowling shoes included",
    ],
  },
  {
    slug: "strike-night",
    name: "Strike Night",
    tagline: "Make a night of it.",
    description:
      "More games, more competition and more time to enjoy the lanes.",
    pricePerPlayer: 20,
    includedGames: 2,
    minPlayers: 2,
    maxPlayers: 6,
    features: [
      "Two games of bowling",
      "Lane hire included",
      "Bowling shoes included",
    ],
  },
  {
    slug: "ultimate",
    name: "The Ultimate",
    tagline: "Go all in.",
    description:
      "The full bowling experience for groups looking to spend more time together.",
    pricePerPlayer: 28,
    includedGames: 3,
    minPlayers: 2,
    maxPlayers: 6,
    features: [
      "Three games of bowling",
      "Lane hire included",
      "Bowling shoes included",
      "Extra time on the lanes",
    ],
  },
];