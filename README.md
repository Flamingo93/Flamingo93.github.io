# Flamingo93.github.io

常智超（DataHero）的个人主页与博客，基于 [Astro](https://astro.build/) 构建，通过 GitHub Actions 自动部署至 GitHub Pages。

## 本地开发

```bash
npm install
npm run dev
```

访问 `http://localhost:4321` 即可预览（2026 年度总结位于 `/2026/`）。

## 内容结构

- `src/content/blog/`：博客文章（Markdown）
- `src/data/site.ts`：站点配置与社交链接
- `src/data/wrapped2026.ts`：2026 年度总结的结构化数据
- `src/pages/2026.astro`：2026 年度总结专属页面

## 部署说明

首次推送升级后的代码后，请前往 GitHub 仓库的 **Settings → Pages → Build and deployment → Source**，将部署源切换为 **GitHub Actions**。
