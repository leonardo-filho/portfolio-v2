"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiLock } from "react-icons/fi";
import type { Project } from "@/data/projects";
import { copy, localizedPath, type Locale } from "@/lib/i18n";
import ProjectVisual from "@/components/ProjectVisual";

export default function ProjectCard({ project, locale, index, featured = false, hidden = false }: { project: Project; locale: Locale; index: number; featured?: boolean; hidden?: boolean }) {
  const t = copy[locale].projects;
  const href = localizedPath(locale, `/projects/${project.id}`);
  return (
    <article className={`project-card${featured ? " project-featured" : ""}`} hidden={hidden}>
      <Link href={href}>
        <div className="project-visual">
          {project.visual ? <ProjectVisual visual={project.visual} locale={locale} /> : project.images[0] && <Image src={project.images[0].src} alt={project.images[0].caption[locale]} width={1200} height={675} sizes={featured ? "(max-width: 680px) 100vw, 60vw" : "(max-width: 680px) 100vw, 50vw"} />}
          <span className="project-type">{project.visibility === "internal" ? <><FiLock/>{t.internal}</> : t.study}</span>
        </div>
        <div className="project-body">
          <div><span className="project-index">0{index + 1}</span><h3>{project.title[locale]}</h3><p>{project.shortDescription[locale]}</p></div>
          <div className="project-tags">{project.technologies.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
          <span className="project-link">{t.view}<FiArrowUpRight/></span>
        </div>
      </Link>
    </article>
  );
}
