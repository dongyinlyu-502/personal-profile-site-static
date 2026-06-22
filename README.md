# Personal Profile Site Static

吕东银的静态个人主页，用于展示个人经历、项目作品、教育背景、奖项证书与工作技能。

## Project Type

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Static export only
- No backend, no login, no database

## Content

主要展示内容来自：

- `data/site-content.json`
- `public/`
- `projects/`
- `posts/`

当前版本已经移除后台登录、API、云端 KV 和个人兴趣模块，适合部署到静态托管平台。

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Static Build

```bash
npm run build
```

Static output:

```text
out
```

For EdgeOne Pages or other static hosting:

- Build command: `npm run build`
- Output directory: `out`

