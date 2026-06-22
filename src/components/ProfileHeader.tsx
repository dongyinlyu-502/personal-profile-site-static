"use client";

import {
  GraduationCap,
  Mail,
  MapPin,
  School,
  Sparkles,
  Trophy,
  TrendingUp,
  Zap,
} from "lucide-react";
import { SiteContent, SiteProfile } from "@/lib/site-types";
import bundledSiteContent from "../../data/site-content.json";

const ui = {
  welcome: "\u6b22\u8fce\u6765\u5230\u6211\u7684\u4e2a\u4eba\u4e3b\u9875",
  tags: [
    "\u9ad8\u7ba1\u652f\u6301",
    "\u82f1\u6587\u529e\u516c",
    "\u9879\u76ee\u63a8\u8fdb",
    "\u6570\u636e\u5206\u6790",
    "\u6295\u8d44\u8005\u7ba1\u7406",
    "AI\u5de5\u5177\u5e94\u7528",
  ],
  stats: [
    {
      value: "9\u5e74+",
      label: "\u590d\u5408\u578b\u5de5\u4f5c\u7ecf\u9a8c",
      detail: "\u4ece\u79c1\u52df\u57fa\u91d1\u5230\u96c6\u56e2\u7ba1\u7406\u5c42\n\u8986\u76d6\u6295\u8d44\u3001\u91d1\u878d\u8fd0\u8425\u4e0e\u6218\u7565\u6267\u884c",
    },
    {
      value: "Top 0.2%",
      label: "\u5956\u5b66\u91d1\u8363\u8a89",
      detail: "\u4e2d\u56fd\u56fd\u5bb6\u5956\u5b66\u91d1\n\u5362\u68ee\u5821\u653f\u5e9c\u5168\u989d\u5956\u5b66\u91d1",
    },
    {
      value: "AI+",
      label: "\u81ea\u52a8\u5316\u5206\u6790\u4e0e\u7ba1\u7406",
      detail: "\u719f\u7ec3\u4f7f\u7528\u5404\u79cd AI \u5de5\u5177\n\u6784\u5efa\u81ea\u52a8\u5206\u6790\u6d41\u7a0b\uff0c\u9a71\u52a8\u6570\u636e\u51b3\u7b56",
    },
    {
      value: "\u53cc\u7855\u58eb",
      label: "\u91d1\u878d\u4e0e\u7ba1\u7406\u80cc\u666f",
      detail:
        "\u89c6\u91ce\u4e0e\u6267\u884c\u5e76\u91cd\n\u517c\u5177\u91d1\u878d\u5206\u6790\u4e0e\u5546\u4e1a\u7ba1\u7406\u80fd\u529b",
    },
  ],
};

const statIcons = [TrendingUp, Trophy, Zap, GraduationCap];
const statTones = [
  {
    card: "border-teal-400/65 bg-teal-950/26 shadow-teal-950/30",
    icon: "border-teal-300/35 bg-teal-300/10 text-teal-200 shadow-[0_0_22px_rgba(45,212,191,0.18)]",
    value: "text-teal-50",
    label: "text-teal-50",
    detail: "text-teal-100/78",
  },
  {
    card: "border-amber-400/65 bg-amber-950/24 shadow-amber-950/30",
    icon: "border-amber-300/35 bg-amber-300/10 text-amber-200 shadow-[0_0_22px_rgba(251,191,36,0.2)]",
    value: "text-amber-50",
    label: "text-amber-50",
    detail: "text-amber-100/78",
  },
  {
    card: "border-violet-400/65 bg-violet-950/24 shadow-violet-950/30",
    icon: "border-violet-300/35 bg-violet-300/10 text-violet-200 shadow-[0_0_22px_rgba(167,139,250,0.2)]",
    value: "text-violet-50",
    label: "text-violet-50",
    detail: "text-violet-100/78",
  },
  {
    card: "border-blue-400/65 bg-blue-950/24 shadow-blue-950/30",
    icon: "border-blue-300/35 bg-blue-300/10 text-blue-200 shadow-[0_0_22px_rgba(96,165,250,0.2)]",
    value: "text-blue-50",
    label: "text-blue-50",
    detail: "text-blue-100/78",
  },
];

const defaults: SiteProfile = {
  name: "\u5415\u4e1c\u94f6",
  headline: "\u91d1\u878d\u5206\u6790\u3001\u98ce\u9669\u76d1\u63a7\u4e0e\u9879\u76ee\u534f\u8c03",
  intro:
    "\u6211\u5e0c\u671b\u8fd9\u4e2a\u4e3b\u9875\u80fd\u50cf\u4e00\u4e2a\u6e05\u6670\u7684\u4e2a\u4eba\u6863\u6848\uff1a\u8bb0\u5f55\u6211\u505a\u8fc7\u7684\u4e8b\u60c5\u3001\u79ef\u7d2f\u7684\u80fd\u529b\u3001\u53c2\u4e0e\u7684\u9879\u76ee\u548c\u9636\u6bb5\u6027\u60f3\u6cd5\u3002",
  location: "\u5362\u68ee\u5821 / \u4e2d\u56fd",
  email: "lyudongyin@gmail.com",
  school: "\u91d1\u878d\u4e0e\u8d22\u5bcc\u7ba1\u7406\u65b9\u5411",
};

const fallbackProfile = {
  ...defaults,
  ...(bundledSiteContent as SiteContent).profile,
};

export default function ProfileHeader() {
  const profile = fallbackProfile;

  return (
    <section className="relative bg-[#06101f]">
      <div className="relative min-h-[650px] overflow-hidden bg-[#06101f]">
          <div
            className="absolute inset-0 bg-no-repeat"
            style={{
              backgroundImage: "url('/hero-beijing-expanded.png')",
              backgroundPosition: "calc(50% + 230px) calc(50% - 110px)",
              backgroundSize: "min(125vw, 90rem) auto",
              WebkitMaskImage:
                "radial-gradient(ellipse 72% 135% at 26% 50%, #000 0%, #000 62%, rgba(0,0,0,0.64) 74%, rgba(0,0,0,0) 88%)",
              maskImage:
                "radial-gradient(ellipse 72% 135% at 26% 50%, #000 0%, #000 62%, rgba(0,0,0,0.64) 74%, rgba(0,0,0,0) 88%)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#06101f_0%,rgba(6,16,31,0)_20%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,10,22,0.96)_0%,rgba(3,10,22,0.82)_34%,rgba(3,10,22,0.38)_61%,rgba(3,10,22,0.08)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#06101f] via-[#06101f]/88 to-transparent" />
          <svg
            className="absolute -inset-x-3 -bottom-px z-20 h-20 w-[calc(100%+1.5rem)] text-white"
            viewBox="0 0 1440 112"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,55 C170,86 304,83 448,62 C594,41 728,53 872,70 C1032,89 1208,51 1440,66 L1440,112 L0,112 Z"
            />
          </svg>

          <div className="relative z-10 mx-auto flex min-h-[650px] w-full max-w-6xl flex-col justify-end px-5 pb-20 pt-16 sm:px-8">
            <div className="max-w-3xl">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/14 bg-white/10 px-3 py-1.5 text-sm font-semibold text-slate-100 backdrop-blur">
                <Sparkles className="h-4 w-4 text-cyan-100" />
                {ui.welcome}
              </p>
              <h1 className="font-display mt-3 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-5 max-w-2xl whitespace-pre-line text-lg font-semibold leading-8 text-slate-200">
                {profile.headline}
              </p>
              <p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-slate-300">
                {profile.intro}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-100">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-cyan-100" />
                  {profile.location}
                </span>
                <a className="inline-flex items-center gap-2 hover:text-white" href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4 text-cyan-100" />
                  {profile.email}
                </a>
                <span className="inline-flex items-center gap-2">
                  <School className="h-4 w-4 text-cyan-100" />
                  {profile.school}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {ui.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/16 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ui.stats.map((stat, index) => {
                const StatIcon = statIcons[index] || TrendingUp;
                const tone = statTones[index] || statTones[0];
                const valueClass = index === 1 ? "text-[1.75rem] sm:text-[1.8rem]" : "text-[2rem] sm:text-[2.05rem]";

                return (
                  <div
                    key={stat.label}
                    className={`group relative min-h-[142px] overflow-hidden rounded-lg border px-5 py-4 shadow-xl backdrop-blur-md transition hover:-translate-y-0.5 ${tone.card}`}
                  >
                    <div className="flex h-full flex-col">
                      <div className="flex min-h-14 items-center gap-4">
                        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border ${tone.icon}`}>
                          <StatIcon className="h-6 w-6" />
                        </span>
                        <div className="min-w-0">
                          <p className={`whitespace-nowrap font-semibold leading-none tracking-normal ${valueClass} ${tone.value}`}>
                            {stat.value}
                          </p>
                          <p className={`mt-1.5 text-xs font-semibold leading-4 tracking-normal ${tone.detail}`}>
                            {stat.label}
                          </p>
                        </div>
                      </div>
                      <div className="my-3 h-px bg-white/12" />
                      <p className={`whitespace-pre-line text-sm font-medium leading-6 ${tone.detail}`}>{stat.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
      </div>

    </section>
  );
}
