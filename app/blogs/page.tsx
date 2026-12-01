import type { Metadata } from "next";
import Link from "next/link";
import { getBlogs } from "@/lib/content";

export const metadata: Metadata = { title: "Blogs" };

export default function Blogs() {
  const blogs = getBlogs();

  return (
    <section className="wrap section blog-index">
      <header className="page-head">
        <p className="eyebrow">Notes &amp; ideas</p>
        <h1>Writing for the<br /><em>curious.</em></h1>
      </header>

      <div className="blog-grid">
        {blogs.map((blog, index) => (
          <Link className="blog-card" href={`/blogs/${blog.slug}`} key={blog.slug}>
            <div className="blog-card-image">
              {blog.featuredImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={blog.featuredImage} alt={blog.title} />
              ) : (
                <span className="blog-card-monogram">A<span>.</span></span>
              )}
              <span className="blog-card-index">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="blog-card-body">
              <div className="blog-card-meta">
                <span>{blog.category}</span>
                <span>{blog.date}</span>
              </div>
              <h2>{blog.title}</h2>
              <p>{blog.summary}</p>
              <span className="blog-card-read">
                {blog.readingTime} min read <span aria-hidden="true">↗</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
