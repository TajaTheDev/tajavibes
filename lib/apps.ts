// Every app Taja builds. Update stats + links as each one ships.
// `project` must match the Project name in the Notion Journal so posts link up.

export type App = {
  slug: string;
  name: string;
  project: string;
  replaces: string;
  blurb: string;
  status: "coming soon" | "building" | "in review" | "live";
  shipBy?: string; // YYYY-MM-DD, leave out until there is a date
  emoji: string;
  appStore?: string;
  googlePlay?: string;
  stats?: {
    days?: number;
    hours?: number;
    tools?: string[];
    hardestBug?: string;
  };
  // Fill in before submitting to the stores. Until then the app has no privacy page.
  privacy?: {
    collects: string;
    stored: string;
  };
};

export const apps: App[] = [
  {
    slug: "sun-tracker",
    name: "Sun Tracker",
    project: "Sun tracker",
    replaces: "Nothing — brand new",
    blurb: "Get your daily sun without burning: best sun window, minutes logged, and a stop-by time from the live UV index.",
    status: "building",
    shipBy: "2027-01-09",
    emoji: "☀️",
    stats: { tools: ["Claude", "Cursor", "Expo", "Open-Meteo"] },
    privacy: {
      collects: "Your approximate location (to get local sun times and UV) and the minutes you log.",
      stored: "On your phone only. Location is sent to Open-Meteo to fetch the forecast and is not stored by the app.",
    },
  },
  {
    slug: "games",
    name: "Daily Puzzles",
    project: "Games app: shell + Sudoku",
    replaces: "LinkedIn games + crossword app",
    blurb: "One app, a new puzzle every day: Sudoku first, then more grid games and a mini crossword, with streaks.",
    status: "coming soon",
    shipBy: "2027-01-16",
    emoji: "🧩",
    stats: { tools: ["Claude", "Cursor", "Expo"] },
    privacy: {
      collects: "Your puzzle times and streaks.",
      stored: "On your phone only.",
    },
  },
  {
    slug: "cycle-tracker",
    name: "Cycle Tracker",
    project: "Cycle tracker",
    replaces: "Flo",
    blurb: "Log your cycle and symptoms and see predictions, with your data staying private.",
    status: "coming soon",
    shipBy: "2027-04-10",
    emoji: "🌸",
    privacy: {
      collects: "Cycle dates, symptoms and notes you enter.",
      stored: "On your phone only. Never shared or sold.",
    },
  },
  {
    slug: "health-tracker",
    name: "Health Tracker",
    project: "Health tracker",
    replaces: "Weight, meals, calories & progress photo apps",
    blurb: "Weight, meals, calories and private progress photos in one place.",
    status: "coming soon",
    shipBy: "2027-05-15",
    emoji: "🥗",
    privacy: {
      collects: "Weight, meals, calories and progress photos you add.",
      stored: "On your phone only. Photos never leave your phone unless you export them.",
    },
  },
  {
    slug: "run-tracker",
    name: "Run Tracker",
    project: "Run tracker",
    replaces: "Strava",
    blurb: "Track runs with GPS: distance, pace, map and history.",
    status: "coming soon",
    shipBy: "2027-06-19",
    emoji: "🏃🏾‍♀️",
    privacy: {
      collects: "Your location while a run is being recorded, plus run history.",
      stored: "On your phone only.",
    },
  },
  {
    slug: "financial-planner",
    name: "Financial Planner",
    project: "Financial planner",
    replaces: "Budget, savings & debt payoff apps",
    blurb: "Budget, save, track spending, pay off debt and build credit in one place.",
    status: "coming soon",
    emoji: "💰",
  },
  {
    slug: "email-cleaner",
    name: "Email Cleaner",
    project: "Email cleaner",
    replaces: "Deleting junk by hand",
    blurb: "Clears promos, junk mail and old newsletters out of your inbox so you get the space back.",
    status: "coming soon",
    emoji: "📧",
  },
  {
    slug: "photo-cleaner",
    name: "Photo Cleaner",
    project: "Photo cleaner",
    replaces: "Scrolling your camera roll to delete stuff",
    blurb: "Finds the screenshots, blurry photos and junk videos of 10 seconds or less filling up your phone.",
    status: "coming soon",
    emoji: "🧹",
  },
];

export const appBySlug = (slug: string) => apps.find((a) => a.slug === slug);
