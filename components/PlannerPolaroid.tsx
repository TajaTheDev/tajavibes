import Link from "next/link";
import { Tape, fmtDate } from "@/components/bits";
import type { App } from "@/lib/apps";

// An open spiral planner with a phone next to it, drawn in the edition's colors.
export function PlannerArt({ className = "" }: { className?: string }) {
  const rings = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="An open paper planner next to its phone app">
      <g transform="rotate(-4 130 105)">
        <rect x="26" y="36" width="208" height="138" rx="9" fill="var(--ink)" />
        <rect x="32" y="30" width="96" height="136" rx="5" fill="var(--card)" />
        <rect x="132" y="30" width="96" height="136" rx="5" fill="var(--card)" />
        <rect x="42" y="42" width="58" height="11" rx="3" fill="var(--primary)" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(42 ${66 + i * 30})`}>
            <rect width="74" height="22" rx="4" fill="var(--secondary)" />
            <rect x="6" y="9" width={[50, 36, 44][i]} height="4" rx="2" fill="var(--ink)" opacity=".55" />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <g key={`${r}-${c}`} transform={`translate(${146 + c * 19} ${46 + r * 23})`}>
              <rect width="14" height="14" rx="4" fill={r * 4 + c < 13 ? "var(--accent)" : "none"} stroke="var(--ink)" strokeWidth="1.6" />
              {r * 4 + c < 13 && <path d="M3.5 7.5 6 10l5-6" fill="none" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
            </g>
          ))
        )}
        {rings.map((i) => (
          <rect key={i} x="121" y={40 + i * 18} width="18" height="6" rx="3" fill="#fff" stroke="var(--ink)" strokeWidth="1.6" />
        ))}
      </g>
      <g transform="rotate(8 264 118)">
        <rect x="230" y="52" width="68" height="128" rx="12" fill="var(--ink)" />
        <rect x="235" y="60" width="58" height="112" rx="7" fill="var(--card)" />
        <circle cx="264" cy="92" r="18" fill="none" stroke="var(--secondary)" strokeWidth="7" />
        <circle cx="264" cy="92" r="18" fill="none" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" strokeDasharray="78 114" transform="rotate(-90 264 92)" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx="245" cy={128 + i * 14} r="4" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.4" />
            <rect x="254" y={126 + i * 14} width={[30, 24, 28][i]} height="4" rx="2" fill="var(--ink)" opacity=".5" />
          </g>
        ))}
      </g>
    </svg>
  );
}

// The main project gets the big foil-framed polaroid at the top of the pinboard.
export default function PlannerPolaroid({ app }: { app: App }) {
  return (
    <Link href={`/apps/${app.slug}`} className="tilt polaroid polaroid-foil relative mx-auto block max-w-3xl" style={{ "--r": "-1.5deg" } as React.CSSProperties}>
      <Tape className="-top-3 left-[12%]" rotate={-7} />
      <Tape className="-top-3 right-[12%]" rotate={6} />
      <div className="grid items-center gap-2 gingham p-4 text-ink sm:grid-cols-[1.2fr_1fr] md:p-6">
        <PlannerArt className="w-full" />
        <div className="bg-card p-4 text-center sm:text-left md:p-5">
          <span className="stamp inline-block bg-card text-base text-primary md:text-lg">main project</span>
          <h2 className="mt-3 font-display text-3xl leading-none text-primary md:text-4xl">{app.name}</h2>
          <p className="mt-2 text-sm leading-snug md:text-base">{app.blurb}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 px-1 pt-3 font-hand text-xl font-bold text-ink md:text-2xl">
        <span>the big one!</span>
        {app.shipBy && <span>launching {fmtDate(app.shipBy)}</span>}
      </div>
    </Link>
  );
}
