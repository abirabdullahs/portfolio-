import fs from "fs";
import path from "path";
import projectsData from "@/data/projects.json";
import blogsData from "@/data/blogs.json";

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string; // markdown
  highlights: string[];
  techStack: string[];
  images: string[];
  github?: string;
  live?: string;
};

export const projects: Project[] = projectsData as Project[];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export type Blog = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  readingTime: number;
  featuredImage?: string;
  featured: boolean;
};
export type BlogPost = Blog & { contentHtml: string };

const blogDir = path.join(process.cwd(), "content", "blogs");
const blogMetadata = blogsData as Blog[];

export function getBlogs(): Blog[] {
  return [...blogMetadata].sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlog(slug: string): BlogPost | undefined {
  const blog = blogMetadata.find((item) => item.slug === slug);
  if (!blog) return undefined;
  return {
    ...blog,
    contentHtml: fs.readFileSync(path.join(blogDir, `${blog.slug}.html`), "utf8"),
  };
}
