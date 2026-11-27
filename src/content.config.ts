import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { postSchema } from "./data/postSchema";

export const collections = {
  post: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/pages/post" }),
    schema: postSchema,
  }),
};
