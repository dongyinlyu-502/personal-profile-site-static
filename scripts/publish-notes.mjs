#!/usr/bin/env node
/**
 * 从 MyBrain 的 10-Ideas 里挑出标了 `publish: true` 的卡片，转成网站的随笔（content/notes/*.md）。
 *
 * 用法：
 *   npm run publish-notes                     # 默认读取 D:\MyBrain
 *   npm run publish-notes -- --from "D:\MyBrain"
 *   npm run publish-notes -- --dry-run        # 只列出会发布什么，不写文件
 *
 * 规则（安全优先）：
 *   - 只读 10-Ideas 文件夹，只取 front matter 里 publish: true 的卡片，其他一律不碰。
 *   - 删掉“相关延伸”“AI 补充视角”“讲座原文”等章节（见 DROP_SECTIONS），以及 [[双链]] 的链接形式。
 *   - 只输出标题、日期、标签、摘要和正文；author / source / verification 等私有字段不会带出去。
 *   - 之前发布过、现在不再标 publish: true 的随笔，会从网站里删掉。
 *   - 建议给每张卡片加一个英文 slug（例如 slug: correlation-not-causation），它会成为文章网址。
 *     没有 slug 时用 “日期 + 短编号” 代替。
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import matter from "gray-matter";

const DROP_SECTIONS = ["相关延伸", "AI 补充视角", "AI补充视角", "讲座原文", "原文", "摘抄", "来源", "待核验", "私人备注"];
const SKIP_FILES = new Set(["index.md", "碎句集.md", "想法碰撞.md", "摘抄集.md"]);

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const fromIndex = args.indexOf("--from");
const brainDir = fromIndex >= 0 ? args[fromIndex + 1] : process.env.MYBRAIN_DIR || "D:\\MyBrain";
const ideasDir = path.join(brainDir, "10-Ideas");
const outDir = path.join(process.cwd(), "content", "notes");

if (!fs.existsSync(ideasDir)) {
  console.error(`找不到 ${ideasDir}。用 --from 指定 MyBrain 所在文件夹。`);
  process.exit(1);
}

function dateString(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return typeof value === "string" ? value : "";
}

function stripSections(markdown) {
  const out = [];
  let dropLevel = 0;
  for (const line of markdown.split(/\r?\n/)) {
    const heading = /^(#{1,6})\s+(.*?)\s*$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      if (dropLevel && level <= dropLevel) dropLevel = 0;
      if (!dropLevel && DROP_SECTIONS.some((name) => heading[2].replace(/\s/g, "").startsWith(name.replace(/\s/g, "")))) {
        dropLevel = level;
        continue;
      }
    }
    if (!dropLevel) out.push(line);
  }
  return out.join("\n");
}

function cleanBody(markdown) {
  let body = markdown.replace(/^\s*# .*\n/, ""); // 标题由网页单独显示
  body = stripSections(body);
  body = body
    .replace(/%%[\s\S]*?%%/g, "") // Obsidian 注释
    .replace(/!\[\[[^\]]*\]\]/g, "") // 嵌入的附件
    .replace(/\[\[([^\]|#]*)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g, (_, name, alias) => alias || name) // 双链 -> 纯文字
    .replace(/^（作者：[^）]*）\s*$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return body;
}

function firstParagraph(body) {
  const para = body.split(/\n\s*\n/).find((p) => p.trim() && !p.trim().startsWith("#")) ?? "";
  const text = para.replace(/[#>*_`-]/g, "").replace(/\s+/g, " ").trim();
  return text.length > 80 ? `${text.slice(0, 80)}…` : text;
}

const published = [];
for (const file of fs.readdirSync(ideasDir)) {
  if (!file.endsWith(".md") || SKIP_FILES.has(file)) continue;
  const { data, content } = matter(fs.readFileSync(path.join(ideasDir, file), "utf8"));
  if (data.publish !== true) continue;

  const date = dateString(data.date ?? data.created);
  let slug = typeof data.slug === "string" ? data.slug.trim().toLowerCase() : "";
  if (slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    console.warn(`跳过 ${file}：slug 只能用小写字母、数字和连字符。`);
    continue;
  }
  if (!slug) slug = `${date || "note"}-${crypto.createHash("sha1").update(file).digest("hex").slice(0, 6)}`;

  const body = cleanBody(content);
  if (!body) {
    console.warn(`跳过 ${file}：去掉私有章节后没有正文。`);
    continue;
  }
  const front = {
    title: String(data.title ?? file.replace(/\.md$/, "")),
    date,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    summary: typeof data.summary === "string" ? data.summary : firstParagraph(body),
    source: "mybrain",
  };
  published.push({ slug, file, text: matter.stringify(`${body}\n`, front) });
}

const slugs = new Set();
for (const p of published) {
  if (slugs.has(p.slug)) {
    console.error(`slug 重复：${p.slug}（${p.file}）。请给其中一张卡片换一个 slug。`);
    process.exit(1);
  }
  slugs.add(p.slug);
}

// 之前从 MyBrain 发布、现在已取消发布的随笔
const stale = fs.existsSync(outDir)
  ? fs.readdirSync(outDir).filter((f) => {
      if (!f.endsWith(".md") || slugs.has(f.replace(/\.md$/, ""))) return false;
      return matter(fs.readFileSync(path.join(outDir, f), "utf8")).data.source === "mybrain";
    })
  : [];

for (const p of published) console.log(`${dryRun ? "将发布" : "发布"}  /notes/${p.slug}  ←  ${p.file}`);
for (const f of stale) console.log(`${dryRun ? "将撤下" : "撤下"}  /notes/${f.replace(/\.md$/, "")}`);
if (!published.length) console.log("没有标 publish: true 的卡片。");

if (!dryRun) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const p of published) fs.writeFileSync(path.join(outDir, `${p.slug}.md`), p.text);
  for (const f of stale) fs.rmSync(path.join(outDir, f));
}
