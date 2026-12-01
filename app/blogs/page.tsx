import type { Metadata } from "next";
import Link from "next/link";
import { getBlogs } from "@/lib/content";

export const metadata: Metadata = { title: "Blogs" };

export default function Blogs() {
  const blogs = getBlogs(); 
  return (
    <section className="wrap section page-head">
      <p className="eyebrow">Blogs</p>
      <h1>Notes &amp; <em>writing</em></h1>
      <ul className="list">
        {blogs.map((b) => (
          <li key={b.slug}>
            <Link href={`/blogs/${b.slug}`}>
              <span className="muted small">{b.date}</span>
              <strong>{b.title}</strong>
              <span className="arrow">↗</span>
            </Link>
            {b.summary && <p className="muted">{b.summary}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
