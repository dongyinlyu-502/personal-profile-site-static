export type TabId = "experience" | "projects" | "articles" | "thoughts" | "interests";

export type ExperienceCategory = "work" | "education" | "skills" | "awards" | "certificates";
export type InterestType = "screen" | "books" | "music";

export type EditableItem = {
  id: string;
  date: string;
  title: string;
  subtitle?: string;
  body: string;
  content?: string;
  tags?: string[];
  category?: ExperienceCategory;
  score?: string;
  rank?: string;
  roles?: string[];
  honors?: string[];
  courses?: string[];
  interestType?: InterestType;
  image?: string;
};

export type ContentMap = Record<TabId, EditableItem[]>;

export type SiteProfile = {
  name: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  school: string;
};

export type SiteContent = {
  profile: SiteProfile;
  content: ContentMap;
  updatedAt: string;
};
