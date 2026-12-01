import fs from "fs";
import path from "path";
import matter from "gray-matter";
import projectsData from "@/data/projects.json";

export type Project = {
  slug: string;
  name: string;
  description: string; // markdown
  images: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = projectsData as Project[];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type Blog = { slug: string; title: string; date: string; summary: string; content: string };

const blogDir = path.join(process.cwd(), "content", "blogs");

export function getBlogs(): Blog[] {
  if (!fs.existsSync(blogDir)) return [];
  return fs
    .readdirSync(blogDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(blogDir, f), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.title ?? f),
        date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "",
        summary: String(data.summary ?? ""),
        content,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getBlog = (slug: string) => getBlogs().find((b) => b.slug === slug);
