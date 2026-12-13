import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllProjects } from "@/lib/api";
import { culture, getAllNotes, journal, places } from "@/lib/content";
import ProjectCards from "@/components/journal/ProjectCards";
import NoteList from "@/components/journal/NoteList";
import ComingSoon from "@/components/journal/ComingSoon";

export default function Home() {
  const projects = getAllProjects().slice(0, 3);
  const notes = getAllNotes().slice(0, 5);
  return (
    <>
      <div className="panorama">
        <div className="bound caption">
          <h1>{journal.title}</h1>
          <p>{journal.tagline}</p>
        </div>
      </div>

      <section className="bound issue intro">
        <p>{journal.intro}</p>
        <div className="introLinks">
          <Link href="/about">关于我 <ArrowRight size={16} /></Link>
          <Link href="/cv">完整简历 <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="bound issue">
        <div className="heading">
          <h2>项目</h2>
          <Link href="/projects">全部项目 <ArrowRight size={18} /></Link>
        </div>
        <ProjectCards projects={projects} />
      </section>

      <section className="bound issue">
        <div className="heading">
          <h2>随笔</h2>
          {notes.length ? <Link href="/notes">全部随笔 <ArrowRight size={18} /></Link> : null}
        </div>
        {notes.length ? (
          <NoteList notes={notes} />
        ) : (
          <ComingSoon title="第一篇随笔正在整理" text="关于商业、社会和日常的一些想法，写好了就会放在这里。" />
        )}
      </section>

      <section className="bound issue">
        <div className="soonRow">
          {culture.length ? null : (
            <ComingSoon href="/culture" title="影音书架" text="喜欢的剧、电影、书和音乐，以及喜欢它们的理由。" />
          )}
          {places.length ? null : (
            <ComingSoon href="/places" title="足迹" text="生活过和去过的城市，以及在那里发生的事。" />
          )}
        </div>
      </section>
    </>
  );
}
