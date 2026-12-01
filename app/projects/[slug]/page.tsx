import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/content";
import Markdown from "@/components/Markdown";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return { title: p?.name ?? "Project" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <div className="project">
      {/* Top half on mobile: swipeable images */}
      <div className="project-gallery" tabIndex={0} aria-label="Project images">
        {p.images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src + i} src={src} alt={`${p.name} screenshot ${i + 1}`} />
        ))}
        {p.images.length > 1 && <span className="count">{p.images.length} images · swipe</span>}
      </div>

      {/* Bottom half on mobile: all other info */}
      <div className="project-info">
        <Link href="/projects" className="link small">← All projects</Link>
        <h1>{p.name}</h1>
        <div className="row">
          {p.github && <a className="btn btn-ghost" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          {p.live && <a className="btn btn-accent" href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
        </div>
        <Markdown>{p.description}</Markdown>
      </div>
    </div>
  );
}
