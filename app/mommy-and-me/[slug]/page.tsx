import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell, Tape } from "@/components/bits";
import { togetherBySlug, togetherProjects } from "@/lib/together";

export const revalidate = 3600; // keeps the quarterly colors current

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

  return (
    <PageShell current="/mommy-and-me" title={project.name} hand={project.tagline}>
      <div className="grid items-start gap-12 md:grid-cols-[1.1fr_1fr]">
        <div className="tilt polaroid relative" style={{ "--r": "-2deg" } as React.CSSProperties}>
          <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-4} />
          <div className="flex aspect-[4/3] items-center justify-center gingham text-9xl" aria-hidden>{project.emoji}</div>
          <span className="absolute bottom-1 left-3 font-hand text-xl font-bold">{project.status === "done" ? "done ✓" : project.status}</span>
        </div>
        <div className="grid gap-9">
          <Note title="the idea" tilt={1}>{project.idea}</Note>
          {project.made && <Note title="what we made" tilt={-1}>{project.made}</Note>}
          <Note title="in real life" tilt={-1}>{project.realLife}</Note>
          {project.learned && <Note title="what we learned" tilt={1}>{project.learned}</Note>}
          <Link href="/mommy-and-me" className="font-hand text-2xl font-bold underline decoration-wavy underline-offset-4">back to Mommy &amp; Me</Link>
        </div>
      </div>
    </PageShell>
  );
}
