import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { localizedPath, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

const locales: Locale[] = ["pt-BR", "en"];

function entry(path: string, priority: number): MetadataRoute.Sitemap {
  const languages = { "pt-BR": absoluteUrl(localizedPath("pt-BR", path)), en: absoluteUrl(localizedPath("en", path)) };
  return locales.map((locale) => ({ url: absoluteUrl(localizedPath(locale, path)), changeFrequency: "monthly", priority, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry("/", 1),
    ...projects.flatMap((project) => entry(`/projects/${project.id}`, 0.8)),
  ];
}
