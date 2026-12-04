import type { Metadata } from "next";
import ProjectDetails from "@/components/ProjectDetails";
import JsonLd from "@/components/JsonLd";
import { projects } from "@/data/projects";
import { projectGraph, projectMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((project) => ({ id: project.id.toString() })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return projectMetadata(projects.find((item) => item.id.toString() === id), "pt-BR");
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  const project = projects.find((item) => item.id.toString() === id);
  return <>{project && <JsonLd data={projectGraph(project, "pt-BR")} />}<ProjectDetails id={id} locale="pt-BR"/></>;
}
