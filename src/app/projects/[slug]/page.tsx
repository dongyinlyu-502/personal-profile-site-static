import { getProjectBySlug, getAllProjects } from "@/lib/api";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, Calendar, Code, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Project } from "@/lib/types";

const text = {
  back: "返回项目",
  visit: "\u8bbf\u95ee\u9879\u76ee",
  techStack: "\u6280\u672f\u6808",
};

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.meta.slug,
  }));
}

export default async function ProjectPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  let project: Project;

  try {
    project = getProjectBySlug(params.slug);
  } catch {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition hover:text-stone-950"
      >
        <ArrowLeft className="h-4 w-4" />
        {text.back}
      </Link>

      <header className="mt-10 grid gap-8 border-b border-stone-200 pb-10 lg:grid-cols-[1fr_0.82fr] lg:items-end">
        <div>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight text-stone-950 sm:text-5xl">
            {project.meta.title}
          </h1>
          <p className="mt-5 text-base leading-8 text-stone-600">{project.meta.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm font-medium text-stone-500">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={project.meta.date}>
                {new Date(project.meta.date).toLocaleDateString("zh-CN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
            {project.meta.link ? (
              <a
                href={project.meta.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-stone-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                <ExternalLink className="h-4 w-4" />
                {text.visit}
              </a>
            ) : null}
          </div>
        </div>

        {project.meta.coverImage ? (
          <div className="quiet-card overflow-hidden p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.meta.coverImage}
              alt={project.meta.title}
              className="aspect-[16/10] w-full rounded-md object-cover"
            />
          </div>
        ) : null}
      </header>

      {project.meta.techStack && project.meta.techStack.length > 0 ? (
        <section className="mt-8 flex flex-col gap-4 rounded-md border border-stone-200 bg-white/45 p-5 sm:flex-row sm:items-center">
          <div className="flex shrink-0 items-center text-sm font-semibold text-stone-950">
            <Code className="mr-2 h-5 w-5 text-teal-700" />
            {text.techStack}
          </div>
          <div className="flex flex-wrap gap-2">
            {project.meta.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      <div className="prose prose-stone mt-10 max-w-none prose-headings:font-semibold prose-a:text-teal-700 prose-img:rounded-md">
        <ReactMarkdown>{project.content}</ReactMarkdown>
      </div>
    </article>
  );
}
