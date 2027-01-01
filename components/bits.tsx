import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { editionFor } from "@/lib/editions";

type CSS = React.CSSProperties & Record<`--${string}`, string>;

export function Tape({ className = "", rotate = -6, style }: { className?: string; rotate?: number; style?: React.CSSProperties }) {
  return <span aria-hidden className={`tape ${className}`} style={{ transform: `rotate(${rotate}deg)`, ...style }} />;
}

export function EditionStamp({ className = "" }: { className?: string }) {
  const e = editionFor();
  return (
    <span className={`stamp inline-block text-lg text-primary ${className}`} title={`${e.name} palette`}>
      {e.label} · {e.name}
    </span>
  );
}

const hasAvatar = () => {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "avatar.png"));
  } catch {
    return false;
  }
};

// Taja's mascot. Drop public/avatar.png in the repo and it replaces the placeholder.
export function Avatar({ size = 150, rotate = -4 }: { size?: number; rotate?: number }) {
  const style: CSS = { width: size, height: size, "--r": `${rotate}deg` };
  if (hasAvatar()) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/avatar.png"
        alt="Taja's avatar: a hand-drawn sticker of her with a laptop"
        className="wiggle shrink-0 object-contain drop-shadow-[0_10px_12px_rgba(40,10,20,0.35)]"
        style={{ ...style, transform: `rotate(${rotate}deg)` }}
      />
    );
  }
  return (
    <span className="sticker shrink-0 rounded-full bg-secondary text-on-secondary flex-col" style={style} aria-label="Taja">
      <span className="font-display leading-none" style={{ fontSize: size * 0.42 }}>T</span>
      <span className="font-hand font-bold -mt-1" style={{ fontSize: size * 0.16 }}>taja vibes</span>
    </span>
  );
}

const sections = [
  { href: "/apps", label: "Apps", shape: "rounded-full" },
  { href: "/journal", label: "Journal", shape: "rounded-[18px]" },
  { href: "/mommy-and-me", label: "Mommy & Me", shape: "rounded-full" },
  { href: "/prints", label: "3D", shape: "rounded-[18px]" },
  { href: "/now", label: "Now", shape: "rounded-full" },
  { href: "/about", label: "About", shape: "rounded-[18px]" },
];

// Mini sticker strip for inner pages: a fixed bar on phones, a top row on desktop.
export function MiniNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-40 md:static md:z-auto">
      <div className="mx-auto flex max-w-5xl items-center gap-2 overflow-x-auto border-t-4 border-white bg-card/95 px-3 py-2 backdrop-blur md:justify-start md:gap-3 md:border-0 md:bg-transparent md:px-6 md:pt-6 md:backdrop-blur-none">
        <Link href="/" className="sticker peel shrink-0 rounded-full bg-primary px-3 py-1 font-display text-sm text-on-primary" style={{ "--r": "-4deg" } as CSS}>
          home
        </Link>
        {sections.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            aria-current={current === s.href ? "page" : undefined}
            className={`sticker shrink-0 ${s.shape} px-3 py-1 font-display text-sm ${current === s.href ? "bg-ink text-card" : i % 2 ? "bg-secondary text-on-secondary" : "bg-accent text-ink"}`}
            style={{ "--r": `${i % 2 ? 3 : -3}deg` } as CSS}
          >
            {s.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function PageShell({ current, title, hand, sticker, children }: { current: string; title: string; hand?: string; sticker?: { src: string; alt: string }; children: React.ReactNode }) {
  return (
    <>
      <MiniNav current={current} />
      <main className="mx-auto max-w-5xl px-5 pb-28 pt-8 md:pb-16">
        <header className={`relative mb-10 ${sticker ? "pr-28 md:pr-56" : ""}`}>
          {sticker && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={sticker.src}
              alt={sticker.alt}
              className="wiggle absolute -top-4 right-0 z-10 h-40 w-auto drop-shadow-[0_10px_12px_rgba(40,10,20,0.35)] md:-top-8 md:h-64"
              style={{ "--r": "5deg", transform: "rotate(5deg)" } as React.CSSProperties}
            />
          )}
          <h1 className="font-display text-5xl leading-[0.95] text-primary md:text-7xl" style={{ textShadow: "3px 3px 0 var(--card)" }}>
            {title}
          </h1>
          {hand && <p className="mt-2 font-hand text-2xl font-bold md:text-3xl">{hand}</p>}
        </header>
        {children}
      </main>
      <Footer />
    </>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto mb-24 flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 pb-8 text-sm md:mb-0">
      <EditionStamp />
      <span className="font-pixel text-lg">tajavibes.exe · made by Taja with Claude + Cursor</span>
    </footer>
  );
}

export const fmtDate = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
