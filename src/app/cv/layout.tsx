import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "吕东银 | 个人简历",
  description: "吕东银的经历、项目、教育背景、奖项证书与工作技能。",
};

export default function CvLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">{children}</main>
      <footer className="border-t border-stone-200 bg-[#f7f3ec] py-8">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-5 text-sm text-stone-500 sm:flex-row sm:px-8">
          <span>{`© ${new Date().getFullYear()} 吕东银`}</span>
          <Link href="/" className="hover:text-stone-900">返回个人志首页</Link>
        </div>
      </footer>
    </div>
  );
}
