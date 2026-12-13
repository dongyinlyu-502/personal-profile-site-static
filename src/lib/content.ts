import fs from "fs";
import path from "path";
import matter from "gray-matter";
import journal from "../../data/journal.json";
import cultureData from "../../data/culture.json";
import placesData from "../../data/places.json";

export { journal };

export { sections } from "./sections";

export type Note = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  content: string;
};

const notesDirectory = path.join(process.cwd(), "content", "notes");

function toDateString(value: unknown) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" ? value : "";
}

export function getAllNotes(): Note[] {
  if (!fs.existsSync(notesDirectory)) return [];
  return fs
    .readdirSync(notesDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(notesDirectory, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? "未命名"),
        date: toDateString(data.date),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        summary: String(data.summary ?? ""),
        content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNote(slug: string) {
  return getAllNotes().find((note) => note.slug === slug);
}

/** 影音书架：data/culture.json。type 例如 剧集 / 电影 / 书籍 / 音乐 / 游戏。 */
export type CultureItem = { type: string; title: string; note?: string; year?: string; link?: string };
export const culture = cultureData as CultureItem[];

/** 足迹：data/places.json。kind 例如 生活过 / 旅行。 */
export type Place = { place: string; country?: string; kind?: string; period?: string; note?: string };
export const places = placesData as Place[];

export function formatDate(date: string) {
  if (!date) return "";
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月`;
}
