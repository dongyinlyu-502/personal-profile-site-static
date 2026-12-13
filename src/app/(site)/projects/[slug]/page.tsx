import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/api";
import { formatDate } from "@/lib/content";
import type { Project } from "@/lib/types";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.meta.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  return { title: `${getProjectBySlug(slug).meta.title} | 东银的个人志` };
}

export default async function ProjectPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  let project: Project;
  try {
    project = getProjectBySlug(slug);
  } catch {
    notFound();
  }
  const { meta } = project;
  // 正文以 “# 标题” 开头时去掉，避免和页面标题重复
  const body = project.content.replace(/^\s*# .*\n/, "");
  return (
    <article className="bound reading">
      <Link href="/projects" className="back"><ArrowLeft size={16} />全部项目</Link>
      <small>{meta.techStack?.join(" · ")}</small>
      <h1>{meta.title}</h1>
      <p className="lede">{meta.description}</p>
      <p className="meta">
        {formatDate(meta.date)}
        {meta.link ? (
          <a href={meta.link} target="_blank" rel="noopener noreferrer">访问项目 <ExternalLink size={14} /></a>
        ) : null}
      </p>
      <div className="prose-journal">
        <ReactMarkdown>{body}</ReactMarkdown>
      </div>
    </article>
  );
}
