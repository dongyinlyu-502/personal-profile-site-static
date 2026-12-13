import Link from "next/link";
import type { Project } from "@/lib/types";
import { formatDate } from "@/lib/content";

export default function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <div className="stories">
      {projects.map(({ meta }) => (
        <Link className="piece" href={`/projects/${meta.slug}`} key={meta.slug}>
          <span className="crop">
            {meta.coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={meta.coverImage} alt="" />
            ) : (
              <span className="cropText">{meta.techStack?.[0] ?? "项目"}</span>
            )}
          </span>
          <small>
            {meta.techStack?.slice(0, 2).join(" · ")}
            {meta.date ? `　/　${formatDate(meta.date)}` : ""}
          </small>
          <h3>{meta.title}</h3>
          <p>{meta.description}</p>
        </Link>
      ))}
    </div>
  );
}
