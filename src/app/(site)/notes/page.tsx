import { getAllNotes } from "@/lib/content";
import NoteList from "@/components/journal/NoteList";
import ComingSoon from "@/components/journal/ComingSoon";

export const metadata = { title: "随笔 | 东银的个人志" };

export default function NotesPage() {
  const notes = getAllNotes();
  return (
    <section className="bound issue archive">
      <h1>随笔</h1>
      <p className="lede">商业思考、社会观察，还有生活里的一些念头。</p>
      {notes.length ? (
        <NoteList notes={notes} />
      ) : (
        <ComingSoon title="第一篇随笔正在整理" text="写好了就会放在这里。" />
      )}
    </section>
  );
}
