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

项目通过 `gh-pages` 分支发布至 GitHub Pages，修改内容后执行一键发布即可：

```bash
npm run deploy
```

（会先执行 `astro build`，再把带 `.nojekyll` 的 `dist/` 产物推送至 `gh-pages` 分支。）
