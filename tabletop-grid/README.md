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

`dist/` 包含两个入口和实验资源，部署时还需提供登录服务。浏览器需要支持 WebGL。学习进度存储在当前站点的 localStorage。

`public/lab/<实验名>/index.html` 提供 14 个可直接访问的实验入口。Vite 开发模式的 SPA 回退使用根入口中的 `%BASE_URL%` 保持路由正确。

## 登录

开发和预览服务读取 `.env` 的 `VITE_AUTH_USERNAME` 与 `VITE_AUTH_PASSWORD`。首次打开时需要登录，刷新和切换实验时同一标签页可恢复有效会话。会话自登录起有效 24 小时，刷新不会续期，退出会使服务端会话失效。勾选「记住用户名」后，登录成功时会在本机浏览器保存用户名，取消勾选立即清除。此功能不保存密码。账号和密码不写入前端构建。

8145 使用 `server/grid-auth.nginx.conf` 配合 PHP-FPM 8.1。将 `server/` 内文件放到站点根目录以外的同级 `auth/` 目录，保证 PHP 可读、`sessions/` 仅 PHP 用户可读写。发布新静态版本时保留该目录。变更线上凭据时，通过 SSH 标准输入将 `scripts/grid_login.py` 的 `credentials('production')` 返回值以 JSON 传给服务器上的 `php provision.php`。仅保存用户名和密码哈希。不要将凭据写入命令行、Git 或日志。

启动开发服务器后可运行 `python -B scripts/check-login.py`，使用本地账号验证登录、深链接、刷新和退出。测试依赖 Python Playwright 和 Chrome。

## 沙盘四季

在大厅或实验右上角点击季节图标，选择春日、盛夏、金秋或冬雪。也可用方向键选择，回车确认，Esc 收起。首次使用和旧版皮肤配置默认显示春日，此后浏览器会记住选择。开启减少动态效果后，花瓣、落叶和雪花停止飘落，树色和积雪仍保留。

可用 `?theme=spring`、`?theme=summer`、`?theme=autumn` 或 `?theme=winter` 指定打开页面时的季节。四季效果由 `public/replica/themes/theme-runtime.js` 和 `themes.css` 提供。

启动 `pnpm dev` 后，安装了 Python Playwright 和 Chrome 的环境可运行 `python scripts/check-seasons.py`，检查季节切换、场景还原、偏好保存及菜单布局。截图输出至 `.cache/seasons/`。

## 河谷样板区

正式入口和各实验默认载入左下角的河谷样板。启动 `pnpm dev` 后，可从[火电厂近景](http://127.0.0.1:5188/?shot=1&tour=plant)或[河谷全景](http://127.0.0.1:5188/?shot=1&tour=valley)进入对照页。底栏提供火电厂、变电站、跨河段、居民区和全景五个机位。点「查看原版」可在当前视角对照，点「回大厅」或按 Esc 退出。教学页面保留原有操作界面。

在大厅或实验地址追加 `?showcase=0`，即可在当前页面完全跳过模型增强模块，例如[原版第一项实验](http://127.0.0.1:5188/lab/balance/?showcase=0)。此开关不写入学习进度。

模型位于 `public/replica/themes/showcase/`。这里使用当前构建的 Three.js 合批器，按场景坐标替换原冷却塔和镇区，复用原有窗灯分区、转轴、线路、车道和季节。低画质和远景省略部分装饰。同步原站构建后需检查 `kit.js` 的模块路径、导出和场景坐标是否仍匹配。

运行 `python -B scripts/check-showcase.py` 可验证机位、对照切换、手机布局、逐级送电及关闭样板。可在命令末尾指定本地服务端口。截图输出到 `.cache/showcase/`。

## 手机界面

手机竖屏时，上方可拖动沙盘，下方可纵向滚动浏览全部实验。点「实验目录」可展开或收起目录。实验页上方显示当前步骤，点箭头查看完整任务和提示。横屏沿用桌面工具栏，可点章节查看实验。旋转设备时保持当前实验和操作状态。

启动开发服务器后，运行 `python scripts/check-mobile-layout.py`，用 Chrome 触屏模拟检查目录、合闸、旋转、隐藏与恢复界面，以及 14 个实验在两种竖屏尺寸下的标签布局。依赖 Python Playwright 和 Chrome，截图保存在 `.cache/mobile-layout/`。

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
