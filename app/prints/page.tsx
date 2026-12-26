import type { Metadata } from "next";
import { PageShell, Tape } from "@/components/bits";
import Draggable from "@/components/Draggable";

export const metadata: Metadata = { title: "3D Prints" };

// Taja: add things you want to print here. Set done: true when printed.
const wishlist = [
  { item: "A phone stand for filming TikToks", done: false },
  { item: "Custom keychains with my logo", done: false },
  { item: "A desk organizer for my pens + cables", done: false },
  { item: "Planter for my desk plant", done: false },
];

export default function PrintsPage() {
  return (
    <PageShell current="/prints" title="3D Prints" hand="the printer isn't humming yet...">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center">
          <span
            className="sticker h-56 w-56 flex-col rounded-full bg-primary text-on-primary"
            style={{ "--r": "-10deg" } as React.CSSProperties}
          >
            <span className="font-display text-4xl leading-none">coming</span>
            <span className="font-display text-5xl leading-none">soon</span>
            <span className="mt-2 font-pixel text-lg">print_queue: 0</span>
          </span>
        </div>
        <Draggable className="relative">
          <div className="relative lined p-6 pt-9 shadow-lg" style={{ transform: "rotate(2deg)" }}>
            <Tape className="-top-3 left-8" rotate={-6} />
            <h2 className="font-display text-2xl text-primary">print wishlist</h2>
            <ul className="mt-2 font-hand text-2xl font-bold leading-[28px]">
              {wishlist.map((w) => (
                <li key={w.item} className={w.done ? "line-through opacity-60" : ""}>
                  {w.done ? "☑" : "☐"} {w.item}
                </li>
              ))}
            </ul>
          </div>
        </Draggable>
      </div>
    </PageShell>
  );
}
