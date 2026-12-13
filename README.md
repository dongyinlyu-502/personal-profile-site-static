# 东银的个人志

吕东银的个人网站。杂志式首页，简历在 `/cv`。

- Next.js App Router（静态导出，`npm run build` 生成 `out/`）
- React + TypeScript + Tailwind CSS（简历页）/ `src/app/(site)/journal.css`（个人志）
- 没有后台、登录和数据库，所有内容都是仓库里的文件

## 网址和内容在哪里改

| 网址 | 内容文件 |
|---|---|
| `/` 首页 | `data/journal.json`（标题、一句话介绍、开场白、邮箱） |
| `/projects`、`/projects/<文件名>` | `projects/*.md`，一个项目一个文件 |
| `/notes`、`/notes/<slug>` | `content/notes/*.md`，由下面的发布脚本从 MyBrain 生成 |
| `/culture` 影音书架 | `data/culture.json` |
| `/places` 足迹 | `data/places.json` |
| `/about` 关于我 | `data/journal.json` 的 `about` |
| `/cv` 简历 | `data/site-content.json`（原来的简历页，未改动） |

没有内容的栏目会显示“即将上线”，首页对应的卡片也会自动出现或消失。

`data/culture.json` 示例：

```json
[
  { "type": "剧集", "title": "漫长的季节", "year": "2023", "note": "喜欢它的理由" }
]
```

`data/places.json` 示例：

```json
[
  { "place": "卢森堡", "country": "卢森堡", "kind": "生活过", "period": "2025 至今", "note": "一句话" }
]
```

## 从 MyBrain 发布随笔

1. 在 MyBrain `10-Ideas` 里，给想公开的卡片的 front matter 加上：

   ```yaml
   publish: true
   slug: correlation-not-causation   # 文章网址，小写英文和连字符；可不写
   summary: 一句话摘要                # 可不写，默认取第一段
   ```

2. 在本项目里运行：

   ```bash
   npm run publish-notes -- --dry-run          # 先看看会发布什么
   npm run publish-notes                       # 默认读取 D:\MyBrain
   npm run publish-notes -- --from "D:\MyBrain"
   ```

脚本只读 `10-Ideas`，只取 `publish: true` 的卡片；会去掉“相关延伸”“AI 补充视角”“讲座原文”等章节和 `[[双链]]`，不会带出 author / source / verification 等字段。取消 `publish: true` 后再运行一次，对应文章会从网站撤下。

## 本地预览

```bash
npm install
npm run dev     # http://localhost:3000
```

推送到 GitHub 的 `main` 分支后，Vercel 会自动更新线上网站。
