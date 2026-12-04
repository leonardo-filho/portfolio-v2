import type { Metadata } from "next";
import { projects, type Project } from "@/data/projects";
import { certifications, resumeByLocale } from "@/data/resume";
import { copy, emailAddress, localizedPath, siteUrl, type Locale } from "@/lib/i18n";

// Everything here is derived from the copy and data files, so search engines and
// AI assistants read exactly what the visible page says.

export const profiles = {
  linkedin: "https://www.linkedin.com/in/leo-filho/",
  github: "https://github.com/leonardo-filho",
};

const ogLocale: Record<Locale, string> = { "pt-BR": "pt_BR", en: "en_US" };
const ogImage: Record<Locale, { url: string; alt: string }> = {
  "pt-BR": { url: "/og-card-pt.png", alt: "Leonardo Filho: dados confiáveis, decisões melhores" },
  en: { url: "/og-card-en.png", alt: "Leonardo Filho: reliable data, better decisions" },
};

export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;
const languageAlternates = (path = "/") => ({
  "pt-BR": localizedPath("pt-BR", path),
  en: localizedPath("en", path),
  "x-default": localizedPath("pt-BR", path),
});

/** Plain text version of the HTML stored in projects.ts. */
export function htmlToText(html: string) {
  return html
    .replace(/<h2>(.*?)<\/h2>/g, "\n\n$1:\n")
    .replace(/<li>/g, "\n- ")
    .replace(/<\/p>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Title without the em dash, same rule the PDF uses. */
export const plainTitle = (text: string) => text.replace(/\s*\u2014\s*/g, ": ");

function sharedOpenGraph(locale: Locale) {
  return {
    siteName: "Leonardo Filho",
    locale: ogLocale[locale],
    alternateLocale: [ogLocale[locale === "en" ? "pt-BR" : "en"]],
    images: [{ ...ogImage[locale], width: 1200, height: 630 }],
  };
}

/** Root layout metadata: defaults every page inherits. */
export function homeMetadata(locale: Locale): Metadata {
  const meta = copy[locale].meta;
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    applicationName: "Leonardo Filho",
    authors: [{ name: "Leonardo Filho", url: siteUrl }],
    creator: "Leonardo Filho",
    alternates: { canonical: localizedPath(locale), languages: languageAlternates() },
    openGraph: { ...sharedOpenGraph(locale), type: "profile", title: meta.title, description: meta.description, url: localizedPath(locale), firstName: "Leonardo", lastName: "Filho" },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [ogImage[locale].url] },
  };
}

export function projectMetadata(project: Project | undefined, locale: Locale): Metadata {
  if (!project) return { title: copy[locale].projects.notFound, robots: { index: false } };
  const path = `/projects/${project.id}`;
  const title = `${project.title[locale]} | Leonardo Filho`;
  const description = project.shortDescription[locale];
  return {
    title,
    description,
    keywords: project.technologies,
    alternates: { canonical: localizedPath(locale, path), languages: languageAlternates(path) },
    openGraph: { ...sharedOpenGraph(locale), type: "article", title, description, url: localizedPath(locale, path), authors: [siteUrl] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage[locale].url] },
  };
}

/** Print-only routes that generate the PDFs: reachable, but not a search result. */
export const printMetadata: Metadata = { robots: { index: false, follow: true }, alternates: {} };

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Person + WebSite, present on every page. */
export function siteGraph(locale: Locale) {
  const t = copy[locale];
  const resume = resumeByLocale[locale];
  const current = resume.experiences[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Leonardo Filho",
        givenName: "Leonardo",
        familyName: "Filho",
        url: siteUrl,
        image: `${siteUrl}/images/leonardo-hero-hd.webp`,
        email: `mailto:${emailAddress}`,
        jobTitle: t.role,
        description: `${t.about.paragraphs[0]} ${t.hero.description}`,
        worksFor: { "@type": "Organization", name: current.company },
        hasOccupation: {
          "@type": "Occupation",
          name: t.role,
          occupationLocation: { "@type": "City", name: "Belém" },
          skills: resume.skillGroups.flatMap((group) => group.items).join(", "),
        },
        address: { "@type": "PostalAddress", addressLocality: "Belém", addressRegion: "PA", addressCountry: "BR" },
        homeLocation: { "@type": "Place", name: locale === "en" ? "Belém, Pará, Brazil" : "Belém, Pará, Brasil" },
        alumniOf: resume.education.map((item) => ({ "@type": "CollegeOrUniversity", name: item.school })),
        hasCredential: [
          ...resume.education.map((item) => ({
            "@type": "EducationalOccupationalCredential",
            name: item.degree,
            credentialCategory: "degree",
            recognizedBy: { "@type": "CollegeOrUniversity", name: item.school },
          })),
          ...certifications.map((cert) => ({
            "@type": "EducationalOccupationalCredential",
            name: cert.name,
            credentialCategory: t.credentials.types[cert.type],
            recognizedBy: { "@type": "Organization", name: cert.issuer },
            dateCreated: cert.year,
            ...(cert.credentialId ? { identifier: cert.credentialId } : {}),
            ...(cert.url ? { url: cert.url } : {}),
          })),
        ],
        knowsAbout: [...new Set(resume.skillGroups.flatMap((group) => group.items))],
        knowsLanguage: resume.languages.map((language) => ({ "@type": "Language", name: language.name, description: language.level })),
        sameAs: [profiles.linkedin, profiles.github],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: "Leonardo Filho",
        description: t.meta.description,
        inLanguage: ["pt-BR", "en"],
        publisher: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };
}

/** ProfilePage for the home of each language, listing every project. */
export function profilePageGraph(locale: Locale) {
  const url = absoluteUrl(localizedPath(locale));
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: copy[locale].meta.title,
    description: copy[locale].meta.description,
    inLanguage: locale,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    hasPart: {
      "@type": "ItemList",
      name: copy[locale].projects.title,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(localizedPath(locale, `/projects/${project.id}`)),
        name: project.title[locale],
      })),
    },
  };
}

export function projectGraph(project: Project, locale: Locale) {
  const home = absoluteUrl(localizedPath(locale));
  const url = absoluteUrl(localizedPath(locale, `/projects/${project.id}`));
  const t = copy[locale].projects;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        url,
        name: project.title[locale],
        headline: project.title[locale],
        description: project.shortDescription[locale],
        abstract: project.businessValue[locale],
        text: [htmlToText(project.longDescription[locale]), ...(project.highlights ?? []).map((item) => `${item.value[locale]} ${item.label[locale]}`)].join("\n"),
        genre: project.visibility === "internal" ? t.internal : t.study,
        keywords: project.technologies.join(", "),
        inLanguage: locale,
        author: { "@id": personId },
        creator: { "@id": personId },
        isPartOf: { "@id": websiteId },
        ...(project.visibility === "internal" ? { sourceOrganization: { "@type": "Organization", name: "Quadra Engenharia" } } : {}),
        ...(project.githubUrl || project.liveUrl ? { sameAs: [project.githubUrl, project.liveUrl].filter(Boolean) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Leonardo Filho", item: home },
          { "@type": "ListItem", position: 2, name: t.title, item: `${home}#projects` },
          { "@type": "ListItem", position: 3, name: project.title[locale], item: url },
        ],
      },
    ],
  };
}
