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
      { type: "li", text: "My own cycle tracker, financial planner and run tracker, replacing apps on my phone with ones I made." },
      { type: "li", text: "An email cleaner, because my inbox is out of control." },
      { type: "li", text: "A 2028 planner app and a physical planner book, launching September 2027." },
      { type: "h2", text: "The rules" },
      { type: "p", text: "One focused hour on weekdays, a 3-hour ship block every Saturday, and a journal post for every ship. Every app goes to the App Store and Google Play — the store reviews are part of the practice." },
      { type: "p", text: "This site changes colors every quarter. This is the Cherry & Sky edition. See you Saturday." },
    ],
  },
  {
    slug: "why-am-i-vibing",
    title: "Why am I Vibing? Why am I Documenting?",
    date: "2026-12-29",
    projects: ["TajaTheDev website + build journal"],
    learned: "I learned that: 1. I procrastinate starting vibe coding projects because of my perceived failure of my first app for homeschooling 2. I need to do plenty micro projects to build confidence, sharpen skills and take away the pressure",
    mood: "excited",
    blocks: [
      { type: "p", text: "Simple. I am a perfectionist and a planner, and I have a tendency of overthinking, over planning, over analyzing and never closing the deal." },
      { type: "p", text: "I want to make apps and explore the usage of AI without the pressure of doing so for money, notoriety or downloads. I want to build things I actually use, and learn more AI skills and capabilities while I'm at it." },
      { type: "p", text: "I also want to take control over where my money goes. By recreating these apps, I can use them for free and take pride that they were made just for me!" },
      { type: "p", text: "I'm also doing this to get over my fear of failure. I feel like my first app for homeschooling was a failure, and that hurts, and it's causing inaction on my part. I need to fail and keep moving forward, not let it stunt my growth." },
    ],
  },
];
