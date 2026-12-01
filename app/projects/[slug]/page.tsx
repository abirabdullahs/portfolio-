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
  return { title: p?.name ?? "Project", description: p?.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <article className="project-page wrap">
      <Link href="/projects" className="link small project-back">← All projects</Link>

      <header className="project-detail-hero">
        <div className="project-detail-copy">
          <p className="eyebrow">{p.category}</p>
          <h1>{p.name}</h1>
          <p className="project-summary">{p.summary}</p>

          <div className="project-stack">
            <p className="project-stack-label">Built with</p>
            <ul className="project-tech-stack" aria-label="Technology stack">
              {p.techStack.map((technology) => (
                <li className="tech-chip" key={technology}>{technology}</li>
              ))}
            </ul>
          </div>

          <div className="project-actions">
            {p.github && (
              <a className="btn btn-ghost" href={p.github} target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {p.live && (
              <a className="btn btn-accent" href={p.live} target="_blank" rel="noreferrer">
                Visit project <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        <div className="project-gallery" tabIndex={0} aria-label="Project images">
          {p.images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src + i} src={src} alt={`${p.name} screenshot ${i + 1}`} />
          ))}
          {p.images.length > 1 && <span className="count">{p.images.length} images · swipe</span>}
        </div>
      </header>

      <section className="project-detail-lower">
        <div className="project-overview">
          <p className="eyebrow">Project overview</p>
          <Markdown>{p.description}</Markdown>
        </div>

        <aside className="project-highlights">
          <p className="eyebrow">Highlights</p>
          <ul>
            {p.highlights.map((highlight, index) => (
              <li key={highlight}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{highlight}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </article>
  );
}
