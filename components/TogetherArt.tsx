import type { TogetherProject } from "@/lib/together";

const spikes = Array.from({ length: 20 }, (_, i) => {
  const a = (i / 20) * Math.PI * 2, r = i % 2 ? 27 : 39;
  return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
}).join(" ");

// Cover art for a project. Anything without its own drawing gets its emoji.
export default function TogetherArt({ project, className = "" }: { project: TogetherProject; className?: string }) {
  if (project.slug !== "germs-vs-white-blood-cells")
    return <span className={`flex items-center justify-center text-8xl ${className}`} aria-hidden>{project.emoji}</span>;
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      <rect width="240" height="180" fill="#f3a6a0" />
      <path d="M-10 50C60 10 150 90 250 40M-10 150C70 110 150 190 250 130" stroke="#ec918c" strokeWidth="22" fill="none" />
      {[[40, 30], [205, 26], [120, 158], [22, 148], [222, 120]].map(([x, y]) => (
        <g key={`${x}`}><circle cx={x} cy={y} r="11" fill="#de6a66" /><circle cx={x} cy={y} r="5" fill="#cf5652" /></g>
      ))}
      <g stroke="#3a1420" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(70 92) rotate(-6)">
          <circle r="35" fill="#fffaf1" />
          <circle cx="-11" cy="-7" r="8" fill="#fff" strokeWidth="2.5" /><circle cx="13" cy="-7" r="8" fill="#fff" strokeWidth="2.5" />
          <circle cx="-8" cy="-6" r="2.5" fill="#3a1420" /><circle cx="16" cy="-6" r="2.5" fill="#3a1420" />
          <path d="M-9 12Q2 22 13 12" fill="none" />
          <circle cx="-34" cy="18" r="13" fill="#3f7fc4" /><circle cx="42" cy="4" r="13" fill="#3f7fc4" />
        </g>
        <g transform="translate(174 92) rotate(6)">
          <polygon points={spikes} fill="#7fb23a" />
          <circle cx="-13" cy="-5" r="8" fill="#fff" strokeWidth="2.5" /><circle cx="9" cy="-5" r="8" fill="#fff" strokeWidth="2.5" />
          <circle cx="-16" cy="-4" r="2.5" fill="#3a1420" /><circle cx="6" cy="-4" r="2.5" fill="#3a1420" />
          <path d="M-22-18L-8-13M18-18L5-13M-12 13Q-2 20 8 11" fill="none" />
          <circle cx="-42" cy="8" r="13" fill="#8a3fa8" /><circle cx="36" cy="18" r="13" fill="#8a3fa8" />
        </g>
      </g>
    </svg>
  );
}
