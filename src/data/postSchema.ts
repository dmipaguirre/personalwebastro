import { z } from "astro/zod";

const emptyToUndefined = (value: unknown) => value === "" ? undefined : value;

export const postSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  publishDate: z.union([z.iso.date(), z.iso.datetime({ offset: true })]),
  author: z.string().min(1).default("Miguel Páez"),
  readingTime: z.string().min(1).default("5"),
  titleCategory: z.string().optional(),
  lang: z.enum(["en", "es"]).default("en"),
  sizeLayout: z.preprocess(emptyToUndefined, z.enum(["wide", "tall", "featured"]).optional()),
  image: z.preprocess(
    (value) => {
      if (value && typeof value === "object" && "url" in value && value.url === "") {
        return undefined;
      }
      return value;
    },
    z.object({
      url: z.union([z.url(), z.string().startsWith("/")]),
      alt: z.string().min(1),
    }).optional(),
  ),
});
