# 桌上电网

本地入口采用目标站点公开发布的完整前端构建，复现其 3D 场景、字体、14 项实验、三级任务和 42 枚印章。不是截图或 iframe，也不需要连接原站加载实验资源。

## 使用

```sh
pnpm install
pnpm dev
```

- 精确复刻版：<http://127.0.0.1:5188/>
- 保留的原 React 实现：<http://127.0.0.1:5188/legacy.html>

```sh
pnpm build
pnpm preview
pnpm test
pnpm check:replica
```

`dist/` 包含两个入口以及全部复刻资源，可部署为静态网站。浏览器需要支持 WebGL。学习进度存储在当前站点的 localStorage。

`public/lab/<实验名>/index.html` 同时提供 14 个可直接访问的实验入口，普通静态服务器也能正确刷新实验页面。Vite 开发模式的 SPA 回退使用根入口中的 `%BASE_URL%` 保持路由正确。

## 沙盘四季

在大厅或实验右上角点击季节图标，选择春日、盛夏、金秋或冬雪。也可用方向键选择，回车确认，Esc 收起。首次使用和旧版皮肤配置默认显示春日，此后浏览器会记住选择。开启减少动态效果后，花瓣、落叶和雪花停止飘落，树色和积雪仍保留。

可用 `?theme=spring`、`?theme=summer`、`?theme=autumn` 或 `?theme=winter` 指定打开页面时的季节。四季效果由 `public/replica/themes/theme-runtime.js` 和 `themes.css` 提供。

启动 `pnpm dev` 后，安装了 Python Playwright 和 Chrome 的环境可运行 `python scripts/check-seasons.py`，检查季节切换、场景还原、偏好保存及菜单布局。截图输出至 `.cache/seasons/`。

## 文件与更新

- `public/replica/assets/`：原站公开发布的 JS、CSS 及字体，保留文件名、相对模块关系和原作者标识。
- `reference/power-systems/index.original.html`：抓取时的原始入口。
- `reference/power-systems/manifest.json`：资源来源、抓取时间、大小及 SHA-256。
- `reference/power-systems/REA-NOTES.md`：逆向证据、验证范围和限制。
- `docs/reference-mobile-parity.md`：原站手机实际做法，以及触屏识别、横竖屏和状态保留的对照结果。
- `src/` 与 `legacy.html`：已有的 React/TypeScript 实现，保留用于继续开发。

手动同步原站最新发布版本：

```sh
python scripts/sync-power-systems.py
```

同步会递归收集入口、静态导入、动态实验模块、CSS 字体依赖，并更新资源清单和复刻入口。不会覆盖 `src/` 或已有的 `legacy.html`。同步后重新执行构建和浏览器检查。

检查资源完整性以及运行中的服务器：

```sh
python scripts/check-replica.py --url http://127.0.0.1:5188/
```

这里复用了发布后的压缩代码，并未恢复原作者的 TypeScript、注释或未公开源码。后续需要深度修改实验逻辑时，可在保留的 React 源码上逐项迁移；不要直接把压缩包当作可维护源码。原站后端、问题报告服务不在静态复刻范围内；本地访问不会启用仅针对原站域名的统计 API。
