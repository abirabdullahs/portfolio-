import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlog, getBlogs } from "@/lib/content";

export function generateStaticParams() {
  return getBlogs().map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const blog = getBlog((await params).slug);
  return { title: blog?.title ?? "Blog", description: blog?.summary };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const blog = getBlog((await params).slug);
  if (!blog) notFound();

  return (
    <article className="wrap section blog-article">
      <Link href="/blogs" className="link small blog-back">← All blogs</Link>

      <header className="blog-article-header">
        <div className="blog-article-meta">
          <span>{blog.category}</span>
          <time dateTime={blog.date}>{blog.date}</time>
          <span>{blog.readingTime} min read</span>
        </div>
        <h1>{blog.title}</h1>
        <p className="blog-article-summary">{blog.summary}</p>
      </header>

      {blog.featuredImage && (
        <figure className="blog-feature-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={blog.featuredImage} alt="" />
        </figure>
      )}

      {/* Blog HTML is generated from Markdown with raw HTML disabled. */}
      <div className="blog-html" dangerouslySetInnerHTML={{ __html: blog.contentHtml }} />

      <footer className="blog-article-footer">
        <Link href="/blogs" className="btn btn-ghost">← More writing</Link>
      </footer>
    </article>
  );
}
