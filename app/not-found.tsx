import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-6 text-center">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/sticker-skip.png" alt="" className="h-72 w-auto -rotate-6 drop-shadow-[0_10px_12px_rgba(40,10,20,0.35)]" />
        <span className="sticker absolute -left-10 bottom-20 rounded-full bg-primary px-4 py-1 font-display text-3xl text-on-primary" style={{ "--r": "-10deg" } as React.CSSProperties}>404</span>
      </div>
      <p className="mt-8 font-hand text-3xl font-bold">this sticker fell off the page.</p>
      <Link href="/" className="sticker mt-6 rounded-full bg-secondary px-6 py-2 font-display text-on-secondary">back home</Link>
    </main>
  );
}
