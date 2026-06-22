export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  excerpt?: string;
}

export interface Post {
  meta: PostMeta;
  content: string;
}

export interface ThoughtMeta {
  slug: string;
  date: string;
}

export interface Thought {
  meta: ThoughtMeta;
  content: string;
}

export interface ProjectMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // Used for sorting or completion date
  link?: string;
  techStack?: string[]; // E.g., ['Next.js', 'Tailwind', 'TypeScript']
  coverImage?: string;
}

export interface Project {
  meta: ProjectMeta;
  content: string;
}
