import Link from "next/link";
import { ArrowLeft, FileText, Mail } from "lucide-react";

const text = {
  back: "\u8fd4\u56de\u9996\u9875",
  name: "\u5415\u4e1c\u94f6",
  title: "\u4e2a\u4eba\u4ecb\u7ecd",
  intro:
    "\u8fd9\u91cc\u4fdd\u7559\u4e3a\u4e00\u4e2a\u72ec\u7acb\u7684\u4e2a\u4eba\u4ecb\u7ecd\u9875\u3002\u76ee\u524d\u9996\u9875\u5df2\u7ecf\u627f\u8f7d\u4e3b\u8981\u7684\u7ecf\u5386\u3001\u8363\u8a89\u548c\u80fd\u529b\u5185\u5bb9\uff0c\u8fd9\u4e00\u9875\u540e\u7eed\u53ef\u4ee5\u5199\u66f4\u5b8c\u6574\u7684\u4e2a\u4eba\u53d9\u8ff0\u3002",
  contact: "\u8054\u7cfb\u6211",
  resume: "\u4e0b\u8f7d\u7b80\u5386",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition hover:text-stone-950"
      >
        <ArrowLeft className="h-4 w-4" />
        {text.back}
      </Link>

      <section className="mt-10 border-b border-stone-200 pb-10">
        <div className="flex items-start gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt={text.name}
            className="h-24 w-24 rounded-md object-cover object-center ring-1 ring-stone-200"
          />
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
              {text.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-stone-700">{text.title}</p>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-base leading-8 text-stone-600">{text.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="mailto:lyudongyin@gmail.com"
            className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white/55 px-4 py-2 text-sm font-semibold text-stone-800"
          >
            <Mail className="h-4 w-4" />
            {text.contact}
          </a>
          <a
            href="/CV/resume.pdf"
            className="inline-flex items-center gap-2 rounded-md bg-stone-950 px-4 py-2 text-sm font-semibold text-white"
          >
            <FileText className="h-4 w-4" />
            {text.resume}
          </a>
        </div>
      </section>
    </div>
  );
}
