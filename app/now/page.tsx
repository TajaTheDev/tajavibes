import type { Metadata } from "next";
import { PageShell, Tape, fmtDate } from "@/components/bits";
import { getNow } from "@/lib/notion";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Now" };

export default async function NowPage() {
  const now = await getNow();
  return (
    <PageShell current="/now" title="Now" hand="what's on my desk this week (straight from my Notion plan)">
      <div className="relative mx-auto max-w-xl rotate-[-2deg] bg-accent p-8 pt-10 shadow-xl">
        <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={2} />
        <p className="font-pixel text-lg">{now.date ? `since ${fmtDate(now.date)}` : "this week"}</p>
        <p className="mt-2 font-display text-3xl leading-tight md:text-4xl">{now.text}</p>
        {now.detail && <p className="mt-4 font-hand text-2xl font-bold">{now.detail}</p>}
      </div>
    </PageShell>
  );
}
