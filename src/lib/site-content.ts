import fs from "fs";
import path from "path";
import { SiteContent } from "./site-types";

const dataDirectory = path.join(process.cwd(), "data");
const dataFile = path.join(dataDirectory, "site-content.json");

export const defaultSiteContent: SiteContent = {
  profile: {
    name: "吕东银",
    headline: "金融分析、风险监控与项目协调",
    intro:
      "我希望这个主页能像一个清晰的个人档案：记录我做过的事情、积累的能力、参与的项目和阶段性想法。",
    location: "卢森堡 / 中国",
    email: "lyudongyin@gmail.com",
    school: "金融与财富管理方向",
  },
  content: {
    experience: [
      {
        id: "work-risk",
        category: "work",
        date: "2024 至今",
        title: "组合风险监控",
        subtitle: "风险监控 / 数据核对",
        body: "参与组合风险监控、风险数据核对和报告材料准备。",
        tags: ["风险监控", "金融数据"],
      },
      {
        id: "work-project",
        category: "work",
        date: "2023 - 2024",
        title: "国际工程项目协调",
        subtitle: "项目协调 / 文档管理",
        body: "参与国际工程项目协调、文档管理和节点跟踪。",
        tags: ["项目协调", "文档管理"],
      },
      {
        id: "edu-finance",
        category: "education",
        date: "2022 - 2024",
        title: "金融与财富管理",
        subtitle: "硕士 / 专业方向",
        body: "系统学习金融分析、财富管理和风险监控相关内容。",
        tags: ["金融", "财富管理"],
      },
      {
        id: "skill-management",
        category: "skills",
        date: "",
        title: "管理协同",
        subtitle: "项目推进 / 会议纪要 / 跨部门沟通",
        body: "能够围绕目标拆解任务、跟踪节点、整理会议纪要和推进材料，帮助团队把复杂事项落到清晰动作上。",
        tags: ["项目协同", "节点跟踪", "结构化表达"],
      },
      {
        id: "skill-finance",
        category: "skills",
        date: "",
        title: "金融分析",
        subtitle: "财报阅读 / 风险信息 / 市场数据",
        body: "能够阅读财务报表，理解资产负债表、利润表和现金流量表中的关键信息，并从数据中提取经营质量、风险信号和汇报重点。",
        tags: ["财报分析", "风险监控", "金融数据"],
      },
      {
        id: "skill-digital",
        category: "skills",
        date: "",
        title: "数字化能力",
        subtitle: "AI 工具 / Vibe Coding / 网页与自动化",
        body: "能够使用 AI 工具辅助写作、资料整理和原型搭建，理解 Vibe Coding 工作流，并能参与个人网站、内容后台和轻量自动化工具的搭建。",
        tags: ["AI工具", "Vibe Coding", "网页搭建"],
      },
      {
        id: "award-demo",
        category: "awards",
        date: "2024",
        title: "阶段性荣誉待补充",
        subtitle: "颁发机构 / 奖项级别",
        body: "这里放置比赛、评优或项目成果相关荣誉。",
        tags: ["荣誉"],
      },
      {
        id: "cert-demo",
        category: "certificates",
        date: "2024",
        title: "专业证书待补充",
        subtitle: "颁发机构 / 证书类型",
        body: "这里放置金融、语言、管理或数字工具类证书。",
        tags: ["证书"],
      },
    ],
    projects: [
      {
        id: "personal-site",
        date: "2026年3月",
        title: "个人经历网站",
        subtitle: "个人内容站 / 管理后台",
        body: "一个用于展示个人经历、项目、文章和荣誉的中文网站。",
        content:
          "<h2>项目背景</h2><p>建立一个能够长期维护的个人内容站，用来展示经历、项目、文章和阶段性想法。</p><h2>我做了什么</h2><p>整理信息架构、页面视觉方向、项目与文章编辑流程，并逐步接入真实后台结构。</p><h2>结果</h2><p>形成可本地编辑、后续可接入 Cloudflare D1/R2 的个人网站雏形。</p>",
        tags: ["个人网站", "内容管理", "项目"],
      },
    ],
    articles: [
      {
        id: "risk-note",
        date: "2026年3月",
        title: "风险监控信息如何整理成清晰汇报",
        subtitle: "金融数据 / 结构化表达",
        body: "把复杂风险信息整理成可汇报、可追踪、可复盘的材料。",
        content:
          "<h2>核心思路</h2><p>风险信息的整理重点不是堆数据，而是把异常、原因、影响和后续动作放在同一条逻辑链中。</p>",
        tags: ["风险监控", "金融数据", "文章"],
      },
      {
        id: "project-writing",
        date: "2026年3月",
        title: "项目材料写作的结构感",
        subtitle: "项目协调 / 文档管理",
        body: "记录项目汇报和材料整理中的结构化写作方法。",
        content:
          "<h2>观察</h2><p>项目材料需要让读者快速知道：现在在哪里、问题是什么、下一步谁来做。</p>",
        tags: ["项目协调", "结构化写作", "文章"],
      },
    ],
    thoughts: [
      {
        id: "site-thinking",
        date: "2026年3月",
        title: "为什么做个人主页",
        subtitle: "阶段性想法",
        body: "个人主页比简历更适合持续展示经历和作品。",
        content:
          "<p>简历更像一次投递材料，个人主页则可以长期沉淀经历、项目、文章和想法。</p>",
        tags: ["个人网站", "想法"],
      },
      {
        id: "career-thinking",
        date: "2026年3月",
        title: "关于能力展示",
        subtitle: "阶段性想法",
        body: "能力最好通过具体经历和项目来呈现。",
        content:
          "<p>单独写能力容易空泛，把能力放进项目、经历和成果里，会更可信。</p>",
        tags: ["职业发展", "想法"],
      },
    ],
    interests: [],
  },
  updatedAt: new Date().toISOString(),
};

export function readSiteContent(): SiteContent {
  if (!fs.existsSync(dataFile)) {
    writeSiteContent(defaultSiteContent);
    return defaultSiteContent;
  }

  const raw = fs.readFileSync(dataFile, "utf8").replace(/^\uFEFF/, "");
  return { ...defaultSiteContent, ...JSON.parse(raw) };
}

export function writeSiteContent(content: SiteContent) {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
  }

  const nextContent: SiteContent = {
    ...content,
    updatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(dataFile, JSON.stringify(nextContent, null, 2), "utf8");
  return nextContent;
}
