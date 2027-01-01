import Link from "next/link";
import { Avatar, EditionStamp, Footer, Tape, fmtDate } from "@/components/bits";
import { getNow, getPosts } from "@/lib/notion";

export const revalidate = 3600;

type CSS = React.CSSProperties & Record<`--${string}`, string>;

const stickers = [
  { href: "/apps", label: "Apps", sub: "things I built", cls: "bg-primary text-on-primary rounded-full w-36 h-36 md:w-44 md:h-44", r: "-8deg" },
  { href: "/journal", label: "Journal", sub: "the build diary", cls: "bg-secondary text-on-secondary rounded-[28px] w-40 h-28 md:w-48 md:h-32", r: "5deg" },
  { href: "/mommy-and-me", label: "Mommy & Me", sub: "built together", cls: "bg-primary text-on-primary rounded-[46%_54%_48%_52%/56%_52%_48%_44%] w-44 h-32 md:w-56 md:h-36", r: "4deg" },
  { href: "/prints", label: "3D Prints", sub: "coming soon", cls: "bg-accent text-ink rounded-[40%_60%_55%_45%/50%_45%_55%_50%] w-36 h-32 md:w-44 md:h-36", r: "-4deg" },
  { href: "/now", label: "Now", sub: "this week", cls: "bg-card text-primary rounded-full w-28 h-28 md:w-32 md:h-32 gingham", r: "10deg" },
  { href: "/about", label: "About", sub: "hi, it's me", cls: "bg-ink text-card rounded-[22px] w-36 h-24 md:w-40 md:h-28", r: "-6deg" },
];

export default async function Home() {
  const [posts, now] = await Promise.all([getPosts(), getNow()]);
  const latest = posts[0];

  return (
    <>
      <main className="mx-auto max-w-5xl px-5 pb-10 pt-8 md:pt-12">
        {/* the sticker sheet */}
        <section aria-label="Sticker sheet" className="paper-card relative overflow-hidden rounded-[28px] border-[3px] border-dashed border-pattern p-5 md:p-10">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-4 stripes opacity-90" aria-hidden />
          <div className="flex flex-wrap items-start justify-between gap-4 pt-3">
            <EditionStamp />
            <span className="font-pixel text-lg opacity-70">sheet no. 001 · peel to open</span>
          </div>

          <div className="mt-6 grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="flex items-end gap-4">
              <Avatar size={200} />
              <div className="relative mb-2 max-w-[13rem] rotate-2 bg-accent p-3 font-hand text-2xl font-bold leading-tight shadow-md">
                <Tape className="-top-3 left-8" rotate={-8} />
                hi, I&apos;m Taja! I vibe code apps &amp; write it all down here.
              </div>
            </div>
            <h1 className="font-display text-6xl leading-[0.85] text-primary md:text-8xl" style={{ textShadow: "4px 4px 0 var(--secondary)" }}>
              taja<br />vibes
            </h1>
          </div>

          <nav aria-label="Sections" className="mt-10 flex flex-wrap items-center justify-center gap-5 md:gap-8">
            {stickers.map((s) => (
              <Link key={s.href} href={s.href} className={`sticker peel flex-col ${s.cls}`} style={{ "--r": s.r } as CSS}>
                <span className="font-display text-2xl leading-none md:text-3xl">{s.label}</span>
                <span className="mt-1 font-hand text-lg font-bold leading-none">{s.sub}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {latest && (
              <Link href={`/journal/${latest.slug}`} className="tilt relative block lined p-5 pt-7 shadow-md" style={{ "--r": "-2deg" } as CSS}>
                <Tape className="-top-3 right-10" rotate={6} />
                <span className="font-pixel text-lg text-primary">latest from the journal · {fmtDate(latest.date)}</span>
                <h2 className="mt-1 font-display text-2xl leading-tight">{latest.title}</h2>
                {latest.learned && <p className="mt-2 font-hand text-xl font-bold">&ldquo;{latest.learned}&rdquo;</p>}
              </Link>
            )}
            <Link href="/now" className="tilt relative block bg-secondary p-5 pt-7 text-on-secondary shadow-md" style={{ "--r": "2deg" } as CSS}>
              <Tape className="-top-3 left-10" rotate={-5} />
              <span className="font-pixel text-lg">now building ↓</span>
              <p className="mt-1 font-display text-2xl leading-tight">{now.text}</p>
              {now.detail && <p className="mt-2 text-sm opacity-80">{now.detail}</p>}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
