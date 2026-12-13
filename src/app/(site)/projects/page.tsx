import { getAllProjects } from "@/lib/api";
import ProjectCards from "@/components/journal/ProjectCards";

export const metadata = { title: "项目 | 东银的个人志" };

export default function ProjectsPage() {
  return (
    <section className="bound issue archive">
      <h1>项目</h1>
      <p className="lede">金融建模、数据分析、AI 自动化和网站开发，做过的东西都放在这里。</p>
      <ProjectCards projects={getAllProjects()} />
    </section>
  );
}
