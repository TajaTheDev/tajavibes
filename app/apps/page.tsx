import Link from "next/link";
import type { Metadata } from "next";
import { PageShell, Tape, fmtDate } from "@/components/bits";
import Draggable from "@/components/Draggable";
import PlannerPolaroid from "@/components/PlannerPolaroid";
import { apps } from "@/lib/apps";

export const metadata: Metadata = { title: "Apps" };

const rot = ["-4deg", "3deg", "-2deg", "5deg", "-5deg", "2deg"];
const bg = ["bg-primary text-on-primary", "bg-secondary text-on-secondary", "bg-accent text-ink", "gingham text-ink"];

export default function AppsPage() {
  const main = apps.find((a) => a.featured);
  const rest = apps.filter((a) => !a.featured);
  return (
    <PageShell current="/apps" title="Apps" hand="1 big planner, 5 apps in 6 months, plus what's next.">
      {main && (
        <Draggable className="relative mb-14 md:mb-16">
          <PlannerPolaroid app={main} />
        </Draggable>
      )}
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-10">
        {rest.map((a, i) => (
          <Draggable key={a.slug} className="relative">
            <Link href={`/apps/${a.slug}`} className="tilt polaroid relative block" style={{ "--r": rot[i % rot.length] } as React.CSSProperties}>
              <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={i % 2 ? 4 : -4} />
              <div className={`flex aspect-square flex-col items-center justify-center ${bg[i % bg.length]}`}>
                <span className="text-4xl md:text-6xl" aria-hidden>{a.emoji}</span>
                <span className="mt-2 px-1 text-center font-display text-lg leading-tight md:mt-3 md:text-2xl">{a.name}</span>
              </div>
              <div className="absolute bottom-1.5 left-3 right-3 flex items-center justify-between font-hand text-sm font-bold md:text-lg">
                <span>{a.status === "live" ? "live ✓" : a.status}</span>
                <span className="opacity-70">{a.shipBy ? fmtDate(a.shipBy).replace(/, \d{4}$/, "") : ""}</span>
              </div>
            </Link>
          </Draggable>
        ))}
      </div>
      <p className="mt-12 hidden font-pixel text-lg opacity-70 md:block">tip: on a computer you can drag the polaroids around.</p>
    </PageShell>
  );
}
