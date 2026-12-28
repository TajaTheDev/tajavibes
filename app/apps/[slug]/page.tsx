import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell, Tape, fmtDate } from "@/components/bits";
import { PlannerArt } from "@/components/PlannerPolaroid";
import { appBySlug, apps } from "@/lib/apps";
import { getPosts } from "@/lib/notion";

export const revalidate = 3600;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = appBySlug((await params).slug);
  return { title: app?.name ?? "App" };
}

function StoreButton({ href, label }: { href?: string; label: string }) {
  if (!href)
    return (
      <span className="sticker rounded-full bg-card px-4 py-2 font-display text-sm opacity-60" style={{ "--r": "-2deg" } as React.CSSProperties}>
        {label} · soon
      </span>
    );
  return (
    <a href={href} className="sticker rounded-full bg-ink px-4 py-2 font-display text-sm text-card" style={{ "--r": "-2deg" } as React.CSSProperties}>
      {label}
    </a>
  );
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = appBySlug((await params).slug);
  if (!app) notFound();
  const posts = (await getPosts()).filter((p) => p.projects.includes(app.project));
  const s = app.stats ?? {};

  return (
    <PageShell current="/apps" title={app.name} hand={`replaces: ${app.replaces}`}>
      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <div className="relative">
          <div className={`tilt polaroid relative ${app.featured ? "polaroid-foil pb-10!" : ""}`} style={{ "--r": "-3deg" } as React.CSSProperties}>
            <Tape className="-top-3 left-6" rotate={-8} />
            <div className="flex aspect-[4/3] items-center justify-center gingham text-8xl">
              {app.featured ? <PlannerArt className="w-[88%]" /> : app.emoji}
            </div>
            <span className="absolute bottom-1.5 left-3 font-hand text-xl font-bold">screenshots coming when it ships</span>
          </div>
          <p className="mt-8 text-lg leading-relaxed">{app.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <StoreButton href={app.appStore} label="App Store" />
            <StoreButton href={app.googlePlay} label="Google Play" />
            {app.privacy && (
              <Link href={`/privacy/${app.slug}`} className="self-center font-hand text-xl font-bold underline decoration-wavy underline-offset-4">
                privacy policy
              </Link>
            )}
          </div>
        </div>

        {/* build stats index card */}
        <aside className="relative h-fit lined p-6 pt-8 shadow-lg" style={{ transform: "rotate(2deg)" }}>
          <Tape className="-top-3 right-8" rotate={7} />
          <h2 className="font-display text-2xl text-primary">build stats</h2>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-[3px] font-hand text-2xl font-bold leading-[28px]">
            <dt>status</dt><dd>{app.status}</dd>
            <dt>ship by</dt><dd>{app.shipBy ? fmtDate(app.shipBy) : "date TBD"}</dd>
            <dt>days</dt><dd>{s.days ?? "—"}</dd>
            <dt>hours</dt><dd>{s.hours ?? "—"}</dd>
            <dt>tools</dt><dd>{s.tools?.join(", ") ?? "—"}</dd>
            <dt>worst bug</dt><dd>{s.hardestBug ?? "ask me after Saturday"}</dd>
          </dl>
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-3xl">journal posts</h2>
        {posts.length === 0 ? (
          <p className="mt-3 font-hand text-2xl font-bold">No posts yet — the first one drops on ship day.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/journal/${p.slug}`} className="paper-card block p-4 hover:-translate-y-0.5 transition-transform">
                  <span className="font-pixel text-lg text-primary">{fmtDate(p.date)}</span>
                  <span className="ml-3 font-display text-xl">{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageShell>
  );
}
