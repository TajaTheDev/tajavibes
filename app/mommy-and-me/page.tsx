import Link from "next/link";
import type { Metadata } from "next";
import { PageShell, Tape } from "@/components/bits";
import Draggable from "@/components/Draggable";
import TogetherArt from "@/components/TogetherArt";
import { ideaJar, togetherProjects } from "@/lib/together";

export const revalidate = 3600; // keeps the quarterly colors current

export const metadata: Metadata = {
  title: "Mommy & Me",
  description: "Games, toys and big ideas Taja builds with her little co-builder.",
};

const rot = ["-2deg", "3deg", "-3deg", "2deg"];

export default function MommyAndMePage() {
  const many = togetherProjects.length > 1;
  return (
    <PageShell current="/mommy-and-me" title="Mommy & Me" hand="my co-builder dreams it up. we build it together.">
      <div className="grid items-start gap-12 md:grid-cols-[1.25fr_1fr]">
        <div className={`grid gap-10 ${many ? "sm:grid-cols-2" : ""}`}>
          {togetherProjects.map((p, i) => (
            <Draggable key={p.slug} className="relative">
              <Link href={`/mommy-and-me/${p.slug}`} className="tilt polaroid relative block pb-4!" style={{ "--r": rot[i % rot.length] } as React.CSSProperties}>
                <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={i % 2 ? 4 : -4} />
                <TogetherArt project={p} className="aspect-[4/3] w-full gingham" />
                <h2 className="mt-3 font-display text-2xl leading-tight text-primary">{p.name}</h2>
                <p className="font-hand text-xl font-bold leading-tight">{p.tagline}</p>
                <span className="mt-2 inline-block font-pixel text-xl underline underline-offset-4">{p.playable ? "play it" : "see it"}</span>
              </Link>
            </Draggable>
          ))}
        </div>

        <div className="grid gap-12">
          <Draggable className="relative">
            <div className="relative lined p-6 pt-9 shadow-lg" style={{ transform: "rotate(2deg)" }}>
              <Tape className="-top-3 left-8" rotate={-6} />
              <h2 className="font-display text-2xl leading-[28px] text-primary">the idea jar</h2>
              <ul className="mt-[7px] font-hand text-2xl font-bold leading-[28px]">
                {ideaJar.map((idea) => <li key={idea} className="pl-5 -indent-5">★ {idea}</li>)}
              </ul>
            </div>
          </Draggable>
          <div className="relative -rotate-2 bg-accent p-6 pt-8 shadow-md">
            <Tape className="-top-3 right-8" rotate={6} />
            <h2 className="font-display text-2xl">who does what</h2>
            <p className="mt-1 font-hand text-2xl font-bold leading-tight">My co-builder is the boss and the designer. I do the typing.</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
