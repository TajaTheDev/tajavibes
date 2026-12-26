// Posts written directly in the code (used before/alongside the Notion journal).
import type { Post } from "./notion";

export const localPosts: Post[] = [
  {
    slug: "the-plan",
    title: "The plan: 5 apps, 1 planner, 6 months",
    date: "2027-01-02",
    projects: ["TajaTheDev website + build journal"],
    learned: "Writing the plan down is half the battle. The other half is shipping every Saturday.",
    mood: "excited",
    blocks: [
      { type: "p", text: "Hi, I'm Taja. I don't have a computer science degree. I learned to build apps by vibe coding with Claude and Cursor, and this site is where I'm going to document all of it — the wins, the broken builds, and everything in between." },
      { type: "h2", text: "What I'm building in the next 6 months" },
      { type: "li", text: "A sun tracker, so I get my sun without burning." },
      { type: "li", text: "A daily puzzles app with Sudoku, grid games and a mini crossword." },
      { type: "li", text: "My own cycle tracker, health tracker and run tracker — replacing the apps on my phone with ones I made." },
      { type: "li", text: "A 2028 planner app and a physical planner book, launching September 2027." },
      { type: "h2", text: "The rules" },
      { type: "p", text: "One focused hour on weekdays, a 3-hour ship block every Saturday, and a journal post for every ship. Every app goes to the App Store and Google Play — the store reviews are part of the practice." },
      { type: "p", text: "This site changes colors every quarter. This is the Cherry & Sky edition. See you Saturday." },
    ],
  },
];
