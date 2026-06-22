import { Project } from "@/lib/types";
import Link from "next/link";

interface ProjectListProps {
  projects: Project[];
}

const emptyText = "\u6682\u65e0\u9879\u76ee";

function formatDate(date: string) {
  if (!date) return "\u65f6\u95f4\u5f85\u8865\u5145";
  return new Date(date).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
  });
}

export default function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return <div className="border-t border-stone-200 py-8 text-center text-stone-500">{emptyText}</div>;
  }

  return (
    <div className="border-b border-stone-200">
      {projects.map((project) => (
        <Link href={`/projects/${project.meta.slug}`} key={project.meta.slug} className="group block">
          <article className="grid gap-3 border-t border-stone-200 py-6 transition hover:bg-white/40 sm:grid-cols-[170px_1fr] sm:px-3">
            <div className="text-sm font-semibold text-stone-500">{formatDate(project.meta.date)}</div>
            <div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-xl font-semibold leading-snug text-stone-950 group-hover:text-teal-700">
                  {project.meta.title}
                </h2>
                <span className="text-sm font-medium text-stone-400">{project.meta.techStack?.join(" / ")}</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-stone-600">{project.meta.description}</p>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}
