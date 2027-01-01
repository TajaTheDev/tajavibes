import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell, Tape } from "@/components/bits";
import TogetherArt from "@/components/TogetherArt";
import GermGame from "@/components/games/GermGame";
import { togetherBySlug, togetherProjects } from "@/lib/together";

export const revalidate = 3600; // keeps the quarterly colors current

// Playable projects: match the slug in lib/together.ts to its game.
const games: Record<string, React.ComponentType> = {
  "germs-vs-white-blood-cells": GermGame,
};

export function generateStaticParams() {
  return togetherProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/mommy-and-me/[slug]">): Promise<Metadata> {
  const project = togetherBySlug((await params).slug);
  return { title: project?.name ?? "Mommy & Me", description: project?.idea };
}

function Note({ title, children, tilt }: { title: string; children: React.ReactNode; tilt: number }) {
  return (
    <section className="relative paper-card p-6 pt-8" style={{ transform: `rotate(${tilt}deg)` }}>
      <Tape className="-top-3 left-8" rotate={tilt * -4} />
      <h2 className="font-display text-2xl text-primary">{title}</h2>
      <p className="mt-2 leading-relaxed">{children}</p>
    </section>
  );
}

export default async function TogetherProjectPage({ params }: PageProps<"/mommy-and-me/[slug]">) {
  const project = togetherBySlug((await params).slug);
  if (!project) notFound();
  const GameView = games[project.slug];

  return (
    <PageShell current="/mommy-and-me" title={project.name} hand={project.tagline}>
      <div className="grid items-start gap-12 md:grid-cols-[1.1fr_1fr]">
        {GameView ? <GameView /> : (
          <div className="polaroid"><TogetherArt project={project} className="aspect-[4/3] w-full gingham" /></div>
        )}
        <div className="grid gap-9">
          <Note title="the idea" tilt={1}>{project.idea}</Note>
          <Note title="what we made" tilt={-1}>{project.made}</Note>
          <Note title="in real life" tilt={1}>{project.realLife}</Note>
          {project.learned && <Note title="what we learned" tilt={-1}>{project.learned}</Note>}
          <Link href="/mommy-and-me" className="font-hand text-2xl font-bold underline decoration-wavy underline-offset-4">back to Mommy &amp; Me</Link>
        </div>
      </div>
    </PageShell>
  );
}
