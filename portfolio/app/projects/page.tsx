import type { Metadata } from "next";
import { projects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section className="wrap section page-head">
      <p className="eyebrow">Projects</p>
      <h1>Things I&apos;ve <em>built</em></h1>
      <div className="grid">
        {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
      </div>
    </section>
  );
}
