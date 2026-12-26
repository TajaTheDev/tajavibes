import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageShell, Tape, fmtDate } from "@/components/bits";
import { getPost, getPosts, type Block } from "@/lib/notion";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return { title: post?.title ?? "Journal" };
}

function Blocks({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    out.push(<Tag key={`l${out.length}`}>{list.items.map((t, i) => <li key={i}>{t}</li>)}</Tag>);
    list = null;
  };
  blocks.forEach((b, i) => {
    if (b.type === "li" || b.type === "oli") {
      const ordered = b.type === "oli";
      if (!list || list.ordered !== ordered) { flush(); list = { ordered, items: [] }; }
      list.items.push(b.text);
      return;
    }
    flush();
    switch (b.type) {
      case "p": out.push(b.text ? <p key={i}>{b.text}</p> : <br key={i} />); break;
      case "h2": out.push(<h2 key={i}>{b.text}</h2>); break;
      case "h3": out.push(<h3 key={i}>{b.text}</h3>); break;
      case "quote": out.push(<blockquote key={i}>{b.text}</blockquote>); break;
      case "callout": out.push(<p key={i} className="rotate-1 bg-accent p-3 font-hand text-2xl font-bold">{b.text}</p>); break;
      case "code": out.push(<pre key={i}>{b.text}</pre>); break;
      case "img":
        out.push(
          <figure key={i} className="polaroid relative my-8 inline-block max-w-full rotate-[-1.5deg]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src} alt={b.caption || ""} className="max-h-[480px] w-auto" />
            {b.caption && <figcaption className="absolute bottom-1.5 left-3 font-hand text-lg font-bold">{b.caption}</figcaption>}
          </figure>
        );
        break;
    }
  });
  flush();
  return <>{out}</>;
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <PageShell current="/journal" title={post.title} hand={fmtDate(post.date)}>
      <article className="relative mx-auto max-w-3xl paper-card p-6 pt-10 md:p-12">
        <Tape className="-top-3 left-12" rotate={-7} />
        <Tape className="-top-3 right-12" rotate={8} />
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt="" className="polaroid mb-6 w-full rotate-1" />
        )}
        <div className="prose-journal">
          <Blocks blocks={post.blocks ?? []} />
        </div>
        {post.learned && (
          <aside className="relative mt-10 rotate-[-2deg] bg-accent p-5 shadow-md">
            <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={3} />
            <span className="font-pixel text-lg">what I learned</span>
            <p className="font-hand text-3xl font-bold leading-tight">{post.learned}</p>
          </aside>
        )}
      </article>
    </PageShell>
  );
}
