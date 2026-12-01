import Link from "next/link";
import type { Project } from "@/lib/content";

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  const plain = p.description.replace(/[#*_`>-]/g, "").replace(/\s+/g, " ").trim();
  return (
    <Link href={`/projects/${p.slug}`} className="card">
      <div className="card-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.images[0] && <img src={p.images[0]} alt={p.name} />}
      </div>
      <div className="card-body">
        <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
        <h3>{p.name}</h3>
        <p>{plain.slice(0, 110)}{plain.length > 110 ? "…" : ""}</p>
      </div>
    </Link>
  );
}
