import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { journal } from "@/lib/content";

export const metadata = { title: "关于我 | 东银的个人志" };

export default function AboutPage() {
  return (
    <section className="bound bio">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/profile.jpg" width={82} height={82} alt="吕东银" />
      <h1>你好，我是吕东银。</h1>
      {journal.about.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <Link href="/cv">完整简历 <ArrowUpRight size={18} /></Link>
      <a href={`mailto:${journal.email}`}><Mail size={18} />给我写信</a>
    </section>
  );
}
