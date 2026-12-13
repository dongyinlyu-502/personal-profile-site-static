import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { ArrowLeft } from "lucide-react";
import { formatDate, getAllNotes, getNote } from "@/lib/content";

// 静态导出要求至少生成一个页面；还没有随笔时生成一个占位路径，访问它会得到 404。
const EMPTY = "_none";

export const dynamicParams = false;

export function generateStaticParams() {
  const notes = getAllNotes();
  return notes.length ? notes.map((n) => ({ slug: n.slug })) : [{ slug: EMPTY }];
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const note = getNote(slug);
  return { title: note ? `${note.title} | 东银的个人志` : "随笔 | 东银的个人志" };
}

export default async function NotePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const note = getNote(slug);
  if (!note) notFound();
  return (
    <article className="bound reading">
      <Link href="/notes" className="back"><ArrowLeft size={16} />全部随笔</Link>
      <small>{note.tags.join(" · ")}</small>
      <h1>{note.title}</h1>
      <p className="meta">{formatDate(note.date)}</p>
      <div className="prose-journal">
        <ReactMarkdown>{note.content}</ReactMarkdown>
      </div>
    </article>
  );
}
