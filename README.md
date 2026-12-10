# Logamee Polish

面向 `https://www.logamee.com/` 的课程阅读体验增强浏览器扩展（Manifest V3，基于 WXT + React + TypeScript + Tailwind CSS）。

## 第一期功能（v0.1.0）
- **自动滚动**：精准定位 `#tour-main-content`（带兜底与 SPA 切课重绑）；支持前台平滑滚动、后台防休眠心跳滚动、速度调节、触底策略（停止 / 回顶循环 / 往返）、真实鼠标/滚轮交互自动暂停。
- **稍后阅读**：按课程章节（`/course-learning/:courseId/:lessonId`）自动去重保存标题、URL 与阅读进度，点击直接打开并恢复上次滚动位置。
- **恢复右键菜单**：在捕获阶段解除网站禁止右键限制（默认推荐 `Shift + 右键`，也可切换为始终恢复），支持右键「添加进稍后阅读」。
- **页内迷你悬浮条**：挂载在 Shadow DOM 内，右下角提供自动滚动、稍后阅读、回到顶部快捷入口。

## 快捷键
- `Alt + S`：开启 / 暂停自动滚动
- `Alt + B`：加入 / 更新稍后阅读
- `Alt + -` / `Alt + =`：减慢 / 加快滚动速度（每次 `±20 px/秒`）
- `Alt + T`：一键切换网站白天 / 黑夜模式

## 本地开发与加载
```bash
npm install
npm run dev     # 开发模式（热更新）
npm run build   # 构建生产包，输出在 .output/chrome-mv3
```

在 Chrome 打开 `chrome://extensions/` → 开启右上角「开发者模式」→ 点击「加载已解压的扩展程序」→ 选择 `.output/chrome-mv3` 目录即可。
