export type DealVariant = "green" | "mustard";

export interface Deal {
  label: string;
  variant: DealVariant;
}

export interface SceneRestaurant {
  id: string;
  name: string;
  image: string;
  rating: string;
  reviews: string;
  distance: string;
  badge?: string;
  friendBadge?: string;
  friendAvatar?: string;
  deals: Deal[];
}

export interface Scene {
  id: string;
  title: string;
  tagline: string;
  avatars: string[];
  restaurants: SceneRestaurant[];
}

// ─── Restaurant detail types ──────────────────────────────────────────────────

export interface DetailDeal {
  id: string;
  title: string;
  description: string;
  variant: "dark" | "green";
  avgValue: string;
  availability: string;
  redemptionBadge: string;
}

export interface ReviewData {
  id: string;
  name: string;
  avatarImage?: string;
  avatarColor?: string;
  avatarInitial?: string;
  rating: number;
  timeAgo: string;
  text: string;
  images?: string[];
  likes: number;
}

export interface RestaurantDetail {
  gallery: string[];
  category: string;
  priceLevel: number;
  detailDeals: DetailDeal[];
  reviews: ReviewData[];
  address: string;
  neighborhood: string;
  hours: string;
  isOpen: boolean;
}

// ─── Scene data ───────────────────────────────────────────────────────────────

export const BURGER_SCENE: Scene = {
  id: "burger",
  title: "For Burger Lovers",
  tagline: "9 other burger lovers would come back",
  avatars: ["/images/avatar-2.jpg", "/images/avatar-3.jpg", "/images/avatar-4.jpg"],
  restaurants: [
    {
      id: "ottos-burger",
      name: "Otto's Burger - Schanzenstraße",
      image: "/images/burger-restaurant-1.jpg",
      rating: "4.9",
      reviews: "940",
      distance: "1.2 km",
      badge: "82% would come back",
      deals: [
        { label: "FREE Drink", variant: "green" },
        { label: "FREE Fries", variant: "green" },
        { label: "FREE Burger", variant: "mustard" },
      ],
    },
    {
      id: "peter-pane",
      name: "Peter Pane Altona",
      image: "/images/burger-restaurant-2.jpg",
      rating: "4.8",
      reviews: "312",
      distance: "800m",
      badge: "Booked 14× this week",
      deals: [
        { label: "1€ Burger", variant: "mustard" },
        { label: "Free Drink", variant: "mustard" },
      ],
    },
    {
      id: "hans-im-gluck",
      name: "Hans im Glück",
      image: "/images/burger-restaurant-3.jpg",
      rating: "4.7",
      reviews: "621",
      distance: "1.8 km",
      badge: "Trending with burger lovers",
      deals: [{ label: "2for1 Burgers", variant: "green" }],
    },
  ],
};

export const BRUNCH_SCENE: Scene = {
  id: "brunch",
  title: "Slow Sunday Mornings",
  tagline: "9 other brunch lovers would come back",
  avatars: ["/images/avatar-1.jpg", "/images/avatar-3.jpg", "/images/avatar-4.jpg"],
  restaurants: [
    {
      id: "camping-coffee",
      name: "Camping Coffee im Kaufmannshaus",
      image: "/images/brunch-restaurant-2.jpg",
      rating: "4.8",
      reviews: "143",
      distance: "200m",
      badge: "12 people like you went this month",
      friendBadge: "Tina tried this",
      friendAvatar: "/images/avatar-1.jpg",
      deals: [
        { label: "2for1 Coffee", variant: "green" },
        { label: "Free Drink", variant: "green" },
      ],
    },
    {
      id: "capos-coffee",
      name: "Capo's Coffee Hafencity",
      image: "/images/brunch-restaurant-3.jpg",
      rating: "4.8",
      reviews: "88",
      distance: "1.0 km",
      badge: "4 out of 5 would return",
      deals: [
        { label: "2for1 Coffee & Cake", variant: "green" },
        { label: "2for1 Matcha", variant: "green" },
      ],
    },
    {
      id: "butchers-daughter",
      name: "The Butcher's Daughter",
      image: "/images/brunch-restaurant-4.jpg",
      rating: "4.6",
      reviews: "204",
      distance: "2.3 km",
      badge: "Popular in your area this week",
      deals: [{ label: "FREE Smoothie", variant: "green" }],
    },
  ],
};

export const LATE_NIGHT_SCENE: Scene = {
  id: "late-night",
  title: "Late Night Snacks",
  tagline: "8 night owls in your area would come back",
  avatars: ["/images/avatar-2.jpg", "/images/avatar-3.jpg", "/images/avatar-4.jpg"],
  restaurants: [
    // ── Top picks — shown in scene row ───────────────────────────────────────
    {
      id: "ottos-burger",
      name: "Otto's Burger - Schanzenstraße",
      image: "/images/burger-restaurant-1.jpg",
      rating: "4.9",
      reviews: "940",
      distance: "1.2 km",
      badge: "Most Redeemed after 10pm",
      friendBadge: "Tina's top pick",
      friendAvatar: "/images/avatar-1.jpg",
      deals: [
        { label: "FREE Drink", variant: "green" },
        { label: "FREE Fries", variant: "green" },
      ],
    },
    {
      id: "hans-im-gluck",
      name: "Hans im Glück",
      image: "/images/burger-restaurant-3.jpg",
      rating: "4.7",
      reviews: "621",
      distance: "1.8 km",
      badge: "82% would come back",
      deals: [{ label: "2for1 Burgers", variant: "green" }],
    },
    {
      id: "peter-pane",
      name: "Peter Pane Altona",
      image: "/images/burger-restaurant-2.jpg",
      rating: "4.8",
      reviews: "312",
      distance: "800m",
      badge: "Open until midnight",
      friendBadge: "Marco's pick",
      friendAvatar: "/images/avatar-2.jpg",
      deals: [
        { label: "1€ Burger", variant: "mustard" },
        { label: "Free Drink", variant: "mustard" },
      ],
    },
    // ── Deeper picks — shown in highlights card ───────────────────────────────
    {
      id: "burgerlich",
      name: "Bürgerlich Hamburg",
      image: "/images/burger-restaurant-5.jpg",
      rating: "4.6",
      reviews: "278",
      distance: "2.1 km",
      badge: "Booked 9× this week",
      deals: [{ label: "2for1 Smash Burger", variant: "green" }],
    },
    {
      id: "burger-boutique",
      name: "Burger Boutique",
      image: "/images/burger-restaurant-6.jpg",
      rating: "4.5",
      reviews: "134",
      distance: "1.6 km",
      badge: "Trending with night owls",
      deals: [
        { label: "FREE Fries", variant: "green" },
        { label: "2for1 Burger", variant: "mustard" },
      ],
    },
  ],
};

export const ALL_SCENES: Scene[] = [LATE_NIGHT_SCENE, BURGER_SCENE, BRUNCH_SCENE];

// Deduplicate across scenes — first occurrence (LATE_NIGHT_SCENE) wins for shared IDs
const _restaurantMap = new Map<string, SceneRestaurant>();
for (const scene of ALL_SCENES) {
  for (const r of scene.restaurants) {
    if (!_restaurantMap.has(r.id)) _restaurantMap.set(r.id, r);
  }
}
export const ALL_RESTAURANTS: SceneRestaurant[] = [..._restaurantMap.values()];

// ─── Restaurant detail data ───────────────────────────────────────────────────

export const RESTAURANT_DETAILS: Record<string, RestaurantDetail> = {
  "ottos-burger": {
    gallery: [
      "/images/burger-detail-1.jpg",
      "/images/burger-detail-2.jpg",
      "/images/burger-detail-3.jpg",
      "/images/burger-detail-4.jpg",
    ],
    category: "Burger, Pizza",
    priceLevel: 2,
    detailDeals: [
      {
        id: "free-drink",
        title: "FREE Drink",
        description: "Order any burger from our menu and choose a free soft drink or juice to go with it.",
        variant: "dark",
        avgValue: "€22",
        availability: "Limited",
        redemptionBadge: "Redeemed 20x this week",
      },
      {
        id: "2for1-burgers",
        title: "2for1 Burgers",
        description: "Order two burgers of your choice and receive a 50% discount on the cheaper one.",
        variant: "green",
        avgValue: "€30",
        availability: "90 days",
        redemptionBadge: "Redeemed 50x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Johanna",
        avatarImage: "/images/avatar-1.jpg",
        rating: 5,
        timeAgo: "3 weeks ago",
        text: "Absolutely incredible burgers — the crispy coating was perfect and the free drink deal made it even better value. Would 100% come back for a Flash Deal night.",
        images: ["/images/burger-review-1.jpg", "/images/burger-review-2.jpg"],
        likes: 16,
      },
      {
        id: "r2",
        name: "Tung Anh",
        avatarColor: "#53f293",
        avatarInitial: "T",
        rating: 3,
        timeAgo: "1 week ago",
        text: "War super lecker",
        likes: 4,
      },
    ],
    address: "Schanzenstraße 14, 20357 Hamburg",
    neighborhood: "Schanzenviertel (1,2 km away)",
    hours: "Closes at 22:30",
    isOpen: true,
  },
  "peter-pane": {
    gallery: [
      "/images/burger-restaurant-4.jpg",
      "/images/burger-restaurant-5.jpg",
      "/images/burger-restaurant-6.jpg",
      "/images/burger-detail-1.jpg",
    ],
    category: "Burger",
    priceLevel: 2,
    detailDeals: [
      {
        id: "1euro-burger",
        title: "1€ Burger",
        description: "Get any classic burger from the menu for just 1€ when you order a full-price drink alongside.",
        variant: "dark",
        avgValue: "€18",
        availability: "Limited",
        redemptionBadge: "Redeemed 14x this week",
      },
      {
        id: "free-drink",
        title: "Free Drink",
        description: "Order any main course and receive a complimentary soft drink of your choice.",
        variant: "green",
        avgValue: "€20",
        availability: "90 days",
        redemptionBadge: "Redeemed 22x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Maria",
        avatarImage: "/images/avatar-2.jpg",
        rating: 5,
        timeAgo: "2 weeks ago",
        text: "The 1€ burger deal is insane value. Quality is really good for the price and the vibe is cosy.",
        likes: 8,
      },
      {
        id: "r2",
        name: "Kai",
        avatarColor: "#dff0ff",
        avatarInitial: "K",
        rating: 4,
        timeAgo: "5 days ago",
        text: "Solid burgers, friendly staff. The deal was still available on a Saturday night — surprisingly.",
        likes: 3,
      },
    ],
    address: "Große Bergstraße 206, 22767 Hamburg",
    neighborhood: "Altona (800 m away)",
    hours: "Closes at 23:00",
    isOpen: true,
  },
  "hans-im-gluck": {
    gallery: [
      "/images/burger-restaurant-5.jpg",
      "/images/burger-restaurant-6.jpg",
      "/images/burger-detail-2.jpg",
      "/images/burger-detail-3.jpg",
    ],
    category: "Burger",
    priceLevel: 2,
    detailDeals: [
      {
        id: "2for1-burgers",
        title: "2for1 Burgers",
        description: "Grab a friend and enjoy two burgers at half price. Any burger from the full menu counts.",
        variant: "dark",
        avgValue: "€28",
        availability: "Limited",
        redemptionBadge: "Redeemed 31x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Sophie",
        avatarImage: "/images/avatar-3.jpg",
        rating: 4,
        timeAgo: "4 days ago",
        text: "Love the forest décor and the 2for1 deal. Brought my sister and we both ordered something different — great way to try more of the menu.",
        likes: 11,
      },
    ],
    address: "Rathausmarkt 5, 20095 Hamburg",
    neighborhood: "Innenstadt (1,8 km away)",
    hours: "Closes at 22:00",
    isOpen: true,
  },
  "camping-coffee": {
    gallery: [
      "/images/brunch-restaurant-5.jpg",
      "/images/brunch-restaurant-6.jpg",
      "/images/friend-restaurant-1.jpg",
      "/images/friend-restaurant-2.jpg",
    ],
    category: "Café, Brunch",
    priceLevel: 1,
    detailDeals: [
      {
        id: "2for1-coffee",
        title: "2for1 Coffee",
        description: "Order two coffees (any size, any style) and we'll only charge you for the more expensive one.",
        variant: "dark",
        avgValue: "€8",
        availability: "Limited",
        redemptionBadge: "Redeemed 12x this week",
      },
      {
        id: "free-drink",
        title: "Free Drink",
        description: "Get any non-alcoholic drink for free with your brunch order.",
        variant: "green",
        avgValue: "€12",
        availability: "90 days",
        redemptionBadge: "Redeemed 8x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Lena",
        avatarImage: "/images/avatar-4.jpg",
        rating: 5,
        timeAgo: "1 week ago",
        text: "My absolute favourite Sunday spot. The outdoor terrace feels like an actual camping trip and the coffee is fantastic. 2for1 deal is incredible value.",
        images: ["/images/brunch-restaurant-1.jpg", "/images/friend-restaurant-3.jpg"],
        likes: 22,
      },
    ],
    address: "Mönckebergstraße 7, 20095 Hamburg",
    neighborhood: "Innenstadt (200 m away)",
    hours: "Closes at 18:00",
    isOpen: true,
  },
  "capos-coffee": {
    gallery: [
      "/images/friend-restaurant-3.jpg",
      "/images/friend-restaurant-4.jpg",
      "/images/friend-restaurant-5.jpg",
      "/images/brunch-restaurant-5.jpg",
    ],
    category: "Café, Coffee",
    priceLevel: 1,
    detailDeals: [
      {
        id: "2for1-coffee-cake",
        title: "2for1 Coffee & Cake",
        description: "Choose any coffee and a slice of cake — we'll charge you for the more expensive one only.",
        variant: "dark",
        avgValue: "€10",
        availability: "Limited",
        redemptionBadge: "Redeemed 9x this week",
      },
      {
        id: "2for1-matcha",
        title: "2for1 Matcha",
        description: "Two matchas for the price of one. Choose oat, almond, or whole milk.",
        variant: "green",
        avgValue: "€9",
        availability: "90 days",
        redemptionBadge: "Redeemed 16x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Anna",
        avatarImage: "/images/avatar-2.jpg",
        rating: 5,
        timeAgo: "3 days ago",
        text: "Best matcha in Hafencity. The 2for1 deal is perfect for a coffee date — we both tried something different.",
        likes: 7,
      },
    ],
    address: "Am Sandtorkai 32, 20457 Hamburg",
    neighborhood: "Hafencity (1,0 km away)",
    hours: "Closes at 19:00",
    isOpen: true,
  },
  "butchers-daughter": {
    gallery: [
      "/images/friend-restaurant-5.jpg",
      "/images/friend-restaurant-6.jpg",
      "/images/brunch-restaurant-6.jpg",
      "/images/indian-restaurant-1.jpg",
    ],
    category: "Café, Vegan",
    priceLevel: 2,
    detailDeals: [
      {
        id: "free-smoothie",
        title: "FREE Smoothie",
        description: "Get a free house smoothie (300ml) with any brunch dish. Your choice of flavour.",
        variant: "dark",
        avgValue: "€14",
        availability: "Limited",
        redemptionBadge: "Redeemed 6x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Mia",
        avatarImage: "/images/avatar-3.jpg",
        rating: 4,
        timeAgo: "2 weeks ago",
        text: "Beautiful spot, amazing plant-based brunch. The free smoothie is a nice touch. A bit of a hike but absolutely worth it.",
        likes: 5,
      },
    ],
    address: "Steindamm 55, 20099 Hamburg",
    neighborhood: "St Georg (2,3 km away)",
    hours: "Closes at 17:00",
    isOpen: false,
  },
  "burgerlich": {
    gallery: [
      "/images/burger-restaurant-5.jpg",
      "/images/burger-restaurant-6.jpg",
      "/images/burger-detail-2.jpg",
      "/images/burger-detail-3.jpg",
    ],
    category: "Burger",
    priceLevel: 2,
    detailDeals: [
      {
        id: "2for1-smash",
        title: "2for1 Smash Burger",
        description: "Order any two smash burgers and pay only for the pricier one. Any combination from the menu.",
        variant: "dark",
        avgValue: "€26",
        availability: "Limited",
        redemptionBadge: "Redeemed 9x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Felix",
        avatarColor: "#53f293",
        avatarInitial: "F",
        rating: 5,
        timeAgo: "5 days ago",
        text: "Best smash burger in Hamburg, hands down. The late-night crowd gives it great energy.",
        likes: 9,
      },
    ],
    address: "Lerchenstraße 43, 22767 Hamburg",
    neighborhood: "Altona (2,1 km away)",
    hours: "Closes at 01:00",
    isOpen: true,
  },
  "burger-boutique": {
    gallery: [
      "/images/burger-restaurant-6.jpg",
      "/images/burger-restaurant-5.jpg",
      "/images/burger-detail-3.jpg",
      "/images/burger-detail-4.jpg",
    ],
    category: "Burger",
    priceLevel: 2,
    detailDeals: [
      {
        id: "free-fries",
        title: "FREE Fries",
        description: "Complimentary portion of fries with any burger order. Upgrade to loaded fries for €2.",
        variant: "dark",
        avgValue: "€5",
        availability: "90 days",
        redemptionBadge: "Redeemed 12x this week",
      },
      {
        id: "2for1-burger",
        title: "2for1 Burger",
        description: "Order any two burgers and get the cheaper one free.",
        variant: "green",
        avgValue: "€22",
        availability: "Limited",
        redemptionBadge: "Redeemed 7x this week",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Jana",
        avatarImage: "/images/avatar-4.jpg",
        rating: 4,
        timeAgo: "1 week ago",
        text: "Small but great burgers. The 2for1 deal is solid value for a late dinner.",
        likes: 6,
      },
    ],
    address: "Schillerstraße 12, 20255 Hamburg",
    neighborhood: "Eimsbüttel (1,6 km away)",
    hours: "Closes at 00:30",
    isOpen: true,
  },
};
