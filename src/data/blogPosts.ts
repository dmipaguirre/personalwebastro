import type { z } from "astro/zod";
import { postSchema } from "./postSchema";

export type PostFrontmatter = z.infer<typeof postSchema>;

export interface PostEntry {
  frontmatter: PostFrontmatter;
  url: string;
}

const postFiles = import.meta.glob<{ frontmatter: unknown; url: string }>(
  "../pages/post/**/*.md",
  { eager: true },
);

export function getAllPosts(): PostEntry[] {
  return Object.entries(postFiles)
    .map(([path, post]) => {
      const parsed = postSchema.safeParse(post.frontmatter);
      if (!parsed.success) {
        throw new Error(`Invalid frontmatter in ${path}: ${parsed.error.message}`);
      }
      return { url: post.url, frontmatter: parsed.data };
    })
    .sort(
      (a, b) =>
        new Date(b.frontmatter.publishDate).getTime() -
        new Date(a.frontmatter.publishDate).getTime(),
    );
}

export function padIndex(n: number): string {
  return String(n).padStart(2, "0");
}

export function formatPostDate(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return `${padIndex(d.getUTCDate())}·${padIndex(d.getUTCMonth() + 1)}·${String(d.getUTCFullYear()).slice(-2)}`;
}
