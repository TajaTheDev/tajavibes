import Link from "next/link";
import type { Metadata } from "next";
import { PageShell, Tape, fmtDate } from "@/components/bits";
import { getPosts } from "@/lib/notion";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Journal" };

const moodEmoji: Record<string, string> = { proud: "🏆", stuck: "🫠", tired: "😴", excited: "✨", chill: "🌿" };

export default async function JournalPage() {
  const posts = await getPosts();
  return (
    <PageShell current="/journal" title="Journal" hand="every ship, every broken build, every lesson."
      sticker={{ src: "/sticker-twirl.png", alt: "Taja's sticker: twirling in a yellow bobble sweater and sequin skirt" }}
    >
      <ol className="space-y-10">
        {posts.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/journal/${p.slug}`}
              className="tilt relative block lined p-6 pt-8 shadow-md"
              style={{ "--r": i % 2 ? "1.2deg" : "-1.2deg" } as React.CSSProperties}
            >
              <Tape className={`-top-3 ${i % 2 ? "right-10" : "left-10"}`} rotate={i % 2 ? 6 : -6} />
              <div className="flex flex-wrap items-center gap-3 font-pixel text-lg text-primary">
                <span>{fmtDate(p.date)}</span>
                {p.mood && <span>{moodEmoji[p.mood] ?? ""} {p.mood}</span>}
                {p.projects.map((pr) => (
                  <span key={pr} className="rounded-full bg-secondary px-2 text-on-secondary">{pr}</span>
                ))}
              </div>
              <h2 className="mt-2 font-display text-3xl leading-tight">{p.title}</h2>
              {p.learned && (
                <p className="mt-3 inline-block -rotate-1 bg-accent px-3 py-1 font-hand text-xl font-bold">
                  learned: {p.learned}
                </p>
              )}
            </Link>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
