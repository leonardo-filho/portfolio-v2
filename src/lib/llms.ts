import { projects } from "@/data/projects";
import { certifications, resumeByLocale } from "@/data/resume";
import { copy, emailAddress, localizedPath, siteUrl, type Locale } from "@/lib/i18n";
import { absoluteUrl, htmlToText, plainTitle, profiles } from "@/lib/seo";

// Plain text views of the site for AI assistants (llmstxt.org). Built from the same
// data files as the pages, so they never drift from what is published.

const clean = plainTitle;
const period = (text: string, locale: Locale) => text.replace(/\s*\u2014\s*/g, locale === "en" ? " to " : " a ");
const projectUrl = (id: number, locale: Locale) => absoluteUrl(localizedPath(locale, `/projects/${id}`));

const labels = {
  "pt-BR": { summary: "Resumo", projects: "Projetos", experience: "Experiência", education: "Formação", languages: "Idiomas", skills: "Ferramentas e práticas", certs: "Cursos e credenciais", contact: "Contato", value: "Aplicação no negócio", numbers: "Números", stack: "Tecnologias", repo: "Repositório", live: "Aplicação" },
  en: { summary: "Summary", projects: "Projects", experience: "Experience", education: "Education", languages: "Languages", skills: "Tools and practices", certs: "Courses and credentials", contact: "Contact", value: "Business application", numbers: "Numbers", stack: "Technologies", repo: "Repository", live: "Application" },
};

function contactLines(locale: Locale) {
  return [
    `- E-mail: ${emailAddress}`,
    `- LinkedIn: ${profiles.linkedin}`,
    `- GitHub: ${profiles.github}`,
    `- ${locale === "en" ? "Resume (PDF)" : "Currículo (PDF)"}: ${siteUrl}${copy[locale].cvFile}`,
    `- ${locale === "en" ? "Location" : "Local"}: ${copy[locale].contact.location}`,
  ];
}

export function llmsIndex() {
  const pt = copy["pt-BR"];
  const en = copy.en;
  return [
    "# Leonardo Filho",
    "",
    `> ${pt.role} (${en.role}) em Belém, Pará, Brasil. ${pt.hero.description}`,
    "",
    pt.about.paragraphs[0],
    "",
    en.about.paragraphs[0],
    "",
    "## Perfil / Profile",
    "",
    `- [Leonardo Filho, em português](${absoluteUrl("/")}): ${pt.meta.description}`,
    `- [Leonardo Filho, in English](${absoluteUrl("/en")}): ${en.meta.description}`,
    `- [Texto completo / Full text](${siteUrl}/llms-full.txt): perfil, experiência, formação e projetos em texto simples.`,
    "",
    "## Projetos / Projects",
    "",
    ...projects.map((project) => `- [${clean(project.title["pt-BR"])}](${projectUrl(project.id, "pt-BR")}): ${project.shortDescription["pt-BR"]} ([EN](${projectUrl(project.id, "en")}))`),
    "",
    `## ${labels["pt-BR"].contact} / ${labels.en.contact}`,
    "",
    ...contactLines("pt-BR"),
    "",
  ].join("\n");
}

function fullProfile(locale: Locale) {
  const t = copy[locale];
  const l = labels[locale];
  const resume = resumeByLocale[locale];
  return [
    `# Leonardo Filho: ${t.role}`,
    "",
    `URL: ${absoluteUrl(localizedPath(locale))}`,
    "",
    `## ${l.summary}`,
    "",
    ...t.about.paragraphs.flatMap((paragraph) => [paragraph, ""]),
    t.hero.description,
    "",
    ...t.capabilities.items.map((item) => `- ${item.title}: ${item.description}`),
    "",
    `## ${l.experience}`,
    "",
    ...resume.experiences.flatMap((job) => [
      `### ${job.role}, ${job.company} (${period(job.period, locale)}, ${job.location})`,
      "",
      ...job.highlights.map((item) => `- ${item}`),
      `- ${l.stack}: ${job.stack.join(", ")}`,
      "",
    ]),
    `## ${l.projects}`,
    "",
    ...projects.flatMap((project) => [
      `### ${clean(project.title[locale])}`,
      "",
      `URL: ${projectUrl(project.id, locale)}`,
      "",
      project.shortDescription[locale],
      "",
      htmlToText(project.longDescription[locale]),
      "",
      `${l.value}: ${project.businessValue[locale]}`,
      ...(project.highlights ? [`${l.numbers}: ${project.highlights.map((item) => `${item.value[locale]} ${item.label[locale]}`).join("; ")}`] : []),
      `${l.stack}: ${project.technologies.join(", ")}`,
      ...(project.githubUrl ? [`${l.repo}: ${project.githubUrl}`] : []),
      ...(project.liveUrl ? [`${l.live}: ${project.liveUrl}`] : []),
      ...(project.visibility === "internal" ? ["", t.projects.internalNote] : []),
      "",
    ]),
    `## ${l.education}`,
    "",
    ...resume.education.map((item) => `- ${item.degree}, ${item.school} (${item.period})`),
    "",
    `## ${l.certs}`,
    "",
    ...certifications.map((cert) => `- ${cert.name}, ${cert.issuer}, ${cert.year}${cert.url ? ` (${cert.url})` : cert.credentialId ? ` (ID ${cert.credentialId})` : ""}`),
    "",
    `## ${l.languages}`,
    "",
    ...resume.languages.map((language) => `- ${language.name}: ${language.level}`),
    "",
    `## ${l.skills}`,
    "",
    ...resume.skillGroups.map((group) => `- ${group.label}: ${group.items.join(", ")}`),
    "",
    `## ${l.contact}`,
    "",
    ...contactLines(locale),
    "",
  ].join("\n");
}

export function llmsFull() {
  return [fullProfile("pt-BR"), "---", "", fullProfile("en")].join("\n");
}
