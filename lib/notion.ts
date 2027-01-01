// Reads the Journal + "Now" from Notion (App Build HQ).
// Needs NOTION_TOKEN in Vercel env, and App Build HQ shared with the integration.
// Without a token the site falls back to the local posts in lib/posts.ts.

import { apps } from "./apps";
import { localPosts } from "./posts";

// Posts and tasks flip over at midnight in SITE_TIMEZONE (set it in Vercel env, UTC if it is missing).
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: process.env.SITE_TIMEZONE || "UTC" });

// Posts dated in the future stay hidden until their day.
const isOut = (p: { date: string }) => p.date.slice(0, 10) <= today();

const NOTION_VERSION = "2025-09-03";
const JOURNAL_DS = "44280f40-9bd0-81dd-8aba-000b273e2c3a";
const TASKS_DS = "43f80f40-9bd0-8150-a7ea-000be58e2557";

export type Block =
  | { type: "p" | "h2" | "h3" | "quote" | "li" | "oli" | "code" | "callout"; text: string }
  | { type: "img"; src: string; caption: string };

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  projects: string[];
  learned: string;
  mood?: string;
  cover?: string;
  id?: string; // Notion page id
  blocks?: Block[];
};

type RichText = { plain_text: string }[];
const plain = (rt?: RichText) => (rt ?? []).map((t) => t.plain_text).join("");

async function notion(path: string, body?: unknown) {
  const token = process.env.NOTION_TOKEN;
  if (!token) return null;
  const res = await fetch(`https://api.notion.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    console.error("Notion error", path, res.status, await res.text());
    return null;
  }
  return res.json();
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const projectNames = new Map<string, string>();
async function projectName(id: string) {
  if (projectNames.has(id)) return projectNames.get(id)!;
  const page = await notion(`pages/${id}`);
  const props = page?.properties ?? {};
  const titleProp = Object.values(props).find((p: any) => p.type === "title") as any;
  const name = plain(titleProp?.title);
  projectNames.set(id, name);
  return name;
}

export async function getPosts(): Promise<Post[]> {
  const data = await notion(`data_sources/${JOURNAL_DS}/query`, {
    filter: { property: "Publish", checkbox: { equals: true } },
    sorts: [{ property: "Date", direction: "descending" }],
  });
  // If Notion is briefly down, fail so the last good version of the page stays up.
  if (!data && process.env.NOTION_TOKEN) throw new Error("Notion journal unavailable");
  if (!data) return localPosts.filter(isOut);
  const posts: Post[] = await Promise.all(
    data.results.map(async (r: any) => {
      const p = r.properties;
      const title = plain(p.Title?.title);
      const projects = await Promise.all((p.Project?.relation ?? []).map((x: any) => projectName(x.id)));
      const file = p.Cover?.files?.[0];
      return {
        id: r.id,
        title,
        slug: plain(p.Slug?.rich_text) || slugify(title),
        date: p.Date?.date?.start ?? r.created_time.slice(0, 10),
        projects,
        learned: plain(p["What I learned"]?.rich_text),
        mood: p.Mood?.select?.name,
        cover: file?.file?.url ?? file?.external?.url,
      };
    })
  );
  // Keep local posts that aren't in Notion yet (e.g. post #1).
  const slugs = new Set(posts.map((x) => x.slug));
  return [...posts, ...localPosts.filter((l) => !slugs.has(l.slug))].filter(isOut).sort((a, b) =>
    b.date.localeCompare(a.date)
  );
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post || !post.id) return post;
  const data = await notion(`blocks/${post.id}/children?page_size=100`);
  const blocks: Block[] = [];
  for (const b of data?.results ?? []) {
    const v = b[b.type];
    switch (b.type) {
      case "paragraph": blocks.push({ type: "p", text: plain(v.rich_text) }); break;
      case "heading_1":
      case "heading_2": blocks.push({ type: "h2", text: plain(v.rich_text) }); break;
      case "heading_3": blocks.push({ type: "h3", text: plain(v.rich_text) }); break;
      case "quote": blocks.push({ type: "quote", text: plain(v.rich_text) }); break;
      case "callout": blocks.push({ type: "callout", text: plain(v.rich_text) }); break;
      case "bulleted_list_item": blocks.push({ type: "li", text: plain(v.rich_text) }); break;
      case "numbered_list_item": blocks.push({ type: "oli", text: plain(v.rich_text) }); break;
      case "code": blocks.push({ type: "code", text: plain(v.rich_text) }); break;
      case "image":
        blocks.push({ type: "img", src: v.file?.url ?? v.external?.url, caption: plain(v.caption) });
        break;
    }
  }
  return { ...post, blocks };
}

export type NowNote = { text: string; detail?: string; date?: string };

const website: NowNote = {
  text: "tajavibes.com",
  detail: "The home for everything I vibe code.",
};

// Only ever returns public copy from lib/apps.ts. Task titles and notes in Notion stay private.
function publicNow(project: string): NowNote | undefined {
  if (project.startsWith("TajaTheDev website")) return website;
  const app =
    apps.find((a) => a.project === project) ??
    (project.startsWith("Games") ? apps.find((a) => a.slug === "games") : undefined) ??
    (project.includes("planner book") ? apps.find((a) => a.featured) : undefined);
  return app && { text: app.name, detail: app.blurb };
}

// "Now" = the project behind the App Build HQ task covering today.
export async function getNow(): Promise<NowNote> {
  const data = await notion(`data_sources/${TASKS_DS}/query`, {
    filter: {
      and: [
        { property: "Date", date: { on_or_before: today() } },
        { property: "Type", select: { does_not_equal: "Review" } },
        { property: "Project", relation: { is_not_empty: true } },
      ],
    },
    sorts: [{ property: "Date", direction: "descending" }],
    page_size: 5,
  });
  for (const row of data?.results ?? []) {
    for (const rel of row.properties.Project?.relation ?? []) {
      const now = publicNow(await projectName(rel.id));
      if (now) return { ...now, date: row.properties.Date?.date?.start };
    }
  }
  return website;
}
