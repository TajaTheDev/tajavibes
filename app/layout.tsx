import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/bagel-fat-one/400.css";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/vt323/400.css";
import "./globals.css";
import { editionFor, editionVars } from "@/lib/editions";

export const metadata: Metadata = {
  metadataBase: new URL("https://tajavibes.com"),
  title: { default: "Taja Vibes — vibe coding build journal", template: "%s · Taja Vibes" },
  description:
    "Taja Moxey's scrapbook of everything she vibe codes: apps, build journal, and (soon) 3D prints.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const edition = editionFor();
  return (
    <html lang="en" style={editionVars(edition) as React.CSSProperties}>
      <body className="min-h-dvh antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
