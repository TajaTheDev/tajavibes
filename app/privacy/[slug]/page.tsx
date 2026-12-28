import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MiniNav, Footer } from "@/components/bits";
import { appBySlug, apps } from "@/lib/apps";

export function generateStaticParams() {
  return apps.filter((a) => a.privacy).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/privacy/[slug]">): Promise<Metadata> {
  const app = appBySlug((await params).slug);
  return { title: app ? `${app.name} privacy policy` : "Privacy policy" };
}

// Plain, readable page for App Store / Google Play reviewers.
export default async function PrivacyPage({ params }: PageProps<"/privacy/[slug]">) {
  const app = appBySlug((await params).slug);
  if (!app?.privacy) notFound();
  return (
    <>
      <MiniNav />
      <main className="mx-auto max-w-3xl px-5 pb-28 pt-8 md:pb-16">
        <article className="paper-card p-7 leading-relaxed md:p-12">
          <h1 className="font-display text-3xl text-primary md:text-4xl">{app.name} — Privacy Policy</h1>
          <p className="mt-2 text-sm opacity-70">Last updated: December 26, 2026</p>

          <h2 className="mt-8 text-xl font-bold">Who we are</h2>
          <p className="mt-2">
            {app.name} is made by Taja Moxey (Moxey Manor). Contact: <a className="underline" href="mailto:tajathedev@gmail.com">tajathedev@gmail.com</a>.
          </p>

          <h2 className="mt-6 text-xl font-bold">What the app collects</h2>
          <p className="mt-2">{app.privacy.collects}</p>

          <h2 className="mt-6 text-xl font-bold">Where it is stored</h2>
          <p className="mt-2">{app.privacy.stored}</p>

          <h2 className="mt-6 text-xl font-bold">What we don&apos;t do</h2>
          <ul className="mt-2 list-disc pl-6">
            <li>We don&apos;t sell your data.</li>
            <li>We don&apos;t show ads or use advertising trackers.</li>
            <li>We don&apos;t require an account.</li>
          </ul>

          <h2 className="mt-6 text-xl font-bold">Deleting your data</h2>
          <p className="mt-2">Because your data stays on your device, deleting the app deletes your data.</p>

          <h2 className="mt-6 text-xl font-bold">Children</h2>
          <p className="mt-2">The app is not directed to children under 13 and does not knowingly collect their information.</p>

          <h2 className="mt-6 text-xl font-bold">Changes</h2>
          <p className="mt-2">If this policy changes, the new version will be posted on this page with a new date.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
