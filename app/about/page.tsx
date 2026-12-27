import type { Metadata } from "next";
import { PageShell, Tape } from "@/components/bits";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell current="/about" title="About me" hand="the girl behind the stickers">
      <div className="grid items-start gap-12 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sticker-skip.png"
            alt="Taja's sticker: skipping in a yellow bobble sweater, sequin skirt and red Mary Janes"
            className="wiggle h-80 w-auto drop-shadow-[0_10px_12px_rgba(40,10,20,0.35)]"
            style={{ "--r": "4deg", transform: "rotate(4deg)" } as React.CSSProperties}
          />
          {/* Taja: replace with a real photo — put it in /public/me.jpg and swap the box below for an <img> */}
          <div className="tilt polaroid relative w-52" style={{ "--r": "4deg" } as React.CSSProperties}>
            <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} />
            <div className="flex aspect-square items-center justify-center gingham font-hand text-2xl font-bold">photo of me soon</div>
            <span className="absolute bottom-1.5 left-3 font-hand text-lg font-bold">me, probably debugging</span>
          </div>
        </div>
        <div className="relative paper-card torn p-7 pb-12 text-lg leading-relaxed">
          <Tape className="-top-3 right-10" rotate={7} />
          <p>
            Hi, I&apos;m <strong>Taja Moxey</strong>. I&apos;m a mom of two, a homeschooler and a serial founder. I&apos;ve run a
            cleaning business, a painting business and a cabinetry company, and these days I build products online.
          </p>
          <p className="mt-4">
            I don&apos;t have a computer science degree. I taught myself full-stack development by <em>vibe coding</em>{" "}
            with Claude and Cursor, and I&apos;m still learning every day. This site is my scrapbook of that journey: every
            app I ship, every bug that humbled me, and soon, the things I 3D print.
          </p>
          <p className="mt-4">
            The plan for 2027: five apps in six months, then a planner app and a real paper planner that launch together.
          </p>
          <p className="mt-6 font-hand text-2xl font-bold">
            say hi → <a href="mailto:tajathedev@gmail.com" className="underline decoration-wavy underline-offset-4">tajathedev@gmail.com</a>
          </p>
        </div>
      </div>
    </PageShell>
  );
}
