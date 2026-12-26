import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-6 text-center">
      <span className="sticker h-48 w-48 flex-col rounded-full bg-primary text-on-primary" style={{ "--r": "-8deg" } as React.CSSProperties}>
        <span className="font-display text-6xl">404</span>
        <span className="font-pixel text-lg">page.exe not found</span>
      </span>
      <p className="mt-8 font-hand text-3xl font-bold">this sticker fell off the page.</p>
      <Link href="/" className="sticker mt-6 rounded-full bg-secondary px-6 py-2 font-display text-on-secondary">back home</Link>
    </main>
  );
}
