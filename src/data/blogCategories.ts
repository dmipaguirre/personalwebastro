export type FolderTheme = "white" | "orange" | "black";

export interface CategoryConfig {
  title: string;
  headline: string;
  theme: FolderTheme;
}

export const categoryConfig: Record<string, CategoryConfig> = {
  idiomas: {
    title: "Idiomas",
    headline: "Aprendizaje de idiomas",
    theme: "white",
  },
  tecnologia: {
    title: "Tecnología",
    headline: "Frontend, Python, Astro y ciberseguridad",
    theme: "orange",
  },
  escritos: {
    title: "Escritos",
    headline: "Ensayos, crónicas y cuaderno de campo",
    theme: "black",
  },
};

export const categoryMap: Record<string, string> = {
  "Linux": "tecnologia",
  "CSS Responsive": "tecnologia",
  "CSS Hamburger": "tecnologia",
  "CSS": "tecnologia",
  "CSS Animation": "tecnologia",
  "Idiomas": "idiomas",
};

export function getCategoryKey(titleCategory?: string, url?: string): string {
  const folder = url?.split("/").filter(Boolean)[1];
  if (folder && Object.hasOwn(categoryConfig, folder)) return folder;
  if (titleCategory && categoryMap[titleCategory]) return categoryMap[titleCategory];
  throw new Error(`Unknown blog category: ${titleCategory ?? url ?? "(missing)"}`);
}
