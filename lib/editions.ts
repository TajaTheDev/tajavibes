// Quarterly color editions. The site switches automatically on the first day
// of each quarter. Palettes come from Taja's fashion pins.
// To add a quarter: copy an entry, change the id, name and colors.

export type Edition = {
  id: string; // "2027-Q1"
  label: string; // stamp text
  name: string;
  colors: {
    paper: string; // page background
    card: string; // cream "paper" cards
    ink: string; // main text
    primary: string; // big pops (stickers, headings)
    onPrimary: string; // text on primary
    secondary: string;
    onSecondary: string;
    accent: string;
    pattern: string; // gingham / grid color
  };
};

export const editions: Edition[] = [
  {
    id: "2027-Q1",
    label: "Q1 '27 edition",
    name: "Cherry & Sky",
    colors: {
      paper: "#F6EBDD",
      card: "#FFFAF1",
      ink: "#4A1020",
      primary: "#D92B2B",
      onPrimary: "#FFFAF1",
      secondary: "#A8CDEE",
      onSecondary: "#4A1020",
      accent: "#F5E39A",
      pattern: "#E9A6A6",
    },
  },
  {
    id: "2027-Q2",
    label: "Q2 '27 edition",
    name: "Lilac & Wine",
    colors: {
      paper: "#F3ECF7",
      card: "#FFFBFF",
      ink: "#3E0F22",
      primary: "#6B1630",
      onPrimary: "#FFFBFF",
      secondary: "#B996E3",
      onSecondary: "#3E0F22",
      accent: "#D3D5DB",
      pattern: "#CDB6EA",
    },
  },
  {
    id: "2027-Q3",
    label: "Q3 '27 edition",
    name: "Lime & Violet",
    colors: {
      paper: "#F2F2E2",
      card: "#FFFFF5",
      ink: "#2E1F3E",
      primary: "#5C3A7E",
      onPrimary: "#FFFFF5",
      secondary: "#A4C639",
      onSecondary: "#2E1F3E",
      accent: "#E987B9",
      pattern: "#C8DD86",
    },
  },
  {
    id: "2027-Q4",
    label: "Q4 '27 edition",
    name: "Cobalt & Tangerine",
    colors: {
      paper: "#F4EEE4",
      card: "#FFFBF4",
      ink: "#14204A",
      primary: "#1F4FD1",
      onPrimary: "#FFFBF4",
      secondary: "#F27A28",
      onSecondary: "#14204A",
      accent: "#6A2C91",
      pattern: "#A9BDF0",
    },
  },
];

export function editionFor(date = new Date()): Edition {
  const q = Math.floor(date.getUTCMonth() / 3) + 1;
  const id = `${date.getUTCFullYear()}-Q${q}`;
  const exact = editions.find((e) => e.id === id);
  if (exact) return exact;
  // Before the first edition: use the first. After the last: use the last.
  return id < editions[0].id ? editions[0] : editions[editions.length - 1];
}

export function editionVars(e: Edition): Record<string, string> {
  const c = e.colors;
  return {
    "--paper": c.paper,
    "--card": c.card,
    "--ink": c.ink,
    "--primary": c.primary,
    "--on-primary": c.onPrimary,
    "--secondary": c.secondary,
    "--on-secondary": c.onSecondary,
    "--accent": c.accent,
    "--pattern": c.pattern,
  };
}
