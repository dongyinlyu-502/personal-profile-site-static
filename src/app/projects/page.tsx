import ProjectList from "@/components/ProjectList";
import { getAllProjects } from "@/lib/api";

const text = {
  kicker: "\u9879\u76ee",
  title: "\u9879\u76ee\u96c6",
  intro:
    "\u8fd9\u4e2a\u9875\u9762\u53ea\u653e\u9879\u76ee\u548c\u4f5c\u54c1\u3002\u8bbe\u8ba1\u4e0a\u4ee5\u6587\u5b57\u7d22\u5f15\u4e3a\u4e3b\uff0c\u4fbf\u4e8e\u5feb\u901f\u770b\u6e05\u9879\u76ee\u65f6\u95f4\u3001\u4e3b\u9898\u548c\u4f60\u505a\u4e86\u4ec0\u4e48\u3002",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <section className="mb-10 max-w-3xl">
        <p className="section-label">{text.kicker}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-stone-950 sm:text-6xl">
          {text.title}
        </h1>
        <p className="mt-5 text-base leading-8 text-stone-600">{text.intro}</p>
      </section>
      <ProjectList projects={projects} />
    </div>
  );
}
