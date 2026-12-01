import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogs, getBlog } from "@/lib/content";
import Markdown from "@/components/Markdown";

export function generateStaticParams() {
  return getBlogs().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBlog((await params).slug);
  return { title: b?.title ?? "Blog", description: b?.summary };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBlog((await params).slug);
  if (!b) notFound();
  return (
    <article className="wrap section article">
      <Link href="/blogs" className="link small">← All blogs</Link>
      <p className="muted small" style={{ marginTop: 24 }}>{b.date}</p>
      <h1>{b.title}</h1>
      <Markdown>{b.content}</Markdown>
    </article>
  );
}
