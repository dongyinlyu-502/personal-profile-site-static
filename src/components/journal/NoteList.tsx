import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Note } from "@/lib/content";

export default function NoteList({ notes }: { notes: Note[] }) {
  return (
    <div>
      {notes.map((note) => (
        <Link className="line" href={`/notes/${note.slug}`} key={note.slug}>
          <small>{formatDate(note.date)}</small>
          <span className="lineText">
            {note.title}
            {note.summary ? <em>{note.summary}</em> : null}
          </span>
          <ArrowUpRight size={18} />
        </Link>
      ))}
    </div>
  );
}
