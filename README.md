# Logamee Polish

> ✨ 面向 [logamee.com](https://www.logamee.com/) 的沉浸式课程阅读体验增强扩展（Manifest V3 · WXT + React + TypeScript + Tailwind CSS）。

[![GitHub Release](https://img.shields.io/github/v/release/sunshu/LogameePolish?style=flat-square&color=0f172a)](https://github.com/sunshu/LogameePolish/releases)
[![CI Build](https://img.shields.io/github/actions/workflow/status/sunshu/LogameePolish/ci.yml?style=flat-square&label=CI%20Build)](https://github.com/sunshu/LogameePolish/actions)

---

## 界面预览

### 沉浸式课程阅读页效果
![沉浸式课程阅读页](docs/images/page-preview-light.png)

### 插件控制面板
| 稍后阅读与进度书签 | 前后台自动滚动 | 课程页布局与夜间护眼 |
| :---: | :---: | :---: |
| <img src="docs/images/popup-read-later.png" width="260" alt="稍后阅读" /> | <img src="docs/images/popup-auto-scroll.png" width="260" alt="自动滚动" /> | <img src="docs/images/popup-appearance.png" width="260" alt="外观美化" /> |

---

## 核心功能

### 1. 稍后阅读（课程进度书签）
- 自动识别课程路径（`/course-learning/:courseId/:lessonId`）并按章节去重，记录文章标题、URL 与当前滚动进度。
- Popup 卡片带可视化进度条，点击即可直达对应章节并**自动定位到上次阅读位置**。

### 2. 前后台自动滚动
- 精准绑定课程正文滚动容器 `#tour-main-content`（带多级兜底与 SPA 切课自动重绑）。
- **前台**使用 `requestAnimationFrame` 平滑滚动；**后台标签页**自动切换为插件后台心跳步进 + `autoDiscardable: false` 防休眠。
- 支持速度滑块与 4 档预设、触底策略（停止 / 回顶循环 / 往返滚动）、真实鼠标/滚轮交互自动暂停。

### 3. 沉浸式课程页布局美化
- **右侧工具栏默认隐藏**：平时自动收起腾出空间，鼠标贴近屏幕最右边缘丝滑滑出。
- **PDF 书签树风格大纲**：重构 `#tour-desktop-outline`，支持「悬浮常驻（透明紧贴正文左侧，底部用户信息独立固定在左下角 hover 显现）」与「沉浸收起（左边缘滑出）」两种模式。
- **正文卡片与极细滚动条**：可实时调节正文阅读宽度（`860px ~ 1480px`），替换原站粗滚动条为 `5px` 极细圆角滚动条。

### 4. 黑夜模式护眼优化
- 内置 3 套护眼深色预设：**柔和深灰** / **暖调炭黑** / **护眼暗绿**（仅在网站开启黑夜模式时生效）。
- 去除黑夜模式下正文 `<h2>` 刺眼的亮蓝底块，支持夜间自动压暗文章图片（鼠标悬停恢复原图）。

### 5. 其他实用增强
- **解除禁止右键**：支持 `Shift + 右键`（推荐，不与网站自带菜单冲突）或始终恢复原生右键，直接右键「添加进稍后阅读」。
- **右下角快捷悬浮条**：挂载在 Shadow DOM（Overlay 模式），提供滚动启停、稍后阅读、回到顶部快捷入口与 Toast 提示。

---

## 快捷键

| 快捷键 | 功能 |
| :--- | :--- |
| `Alt + S` | 开启 / 暂停自动滚动 |
| `Alt + -` / `Alt + =` | 减慢 / 加快滚动速度（每次 `±20 px/秒`） |
| `Alt + T` | 一键切换网站白天 / 黑夜模式 |
| `Alt + B` | 加入 / 更新稍后阅读进度 |

---

## 安装使用

### 方式一：直接下载 Release 安装包（推荐）
1. 前往 [Releases 页面](https://github.com/sunshu/LogameePolish/releases) 下载最新的 `logamee-polish-*-chrome.zip` 并解压。
2. 在 Chrome 打开 `chrome://extensions/`，开启右上角 **开发者模式**。
3. 点击 **加载已解压的扩展程序**，选择解压后的目录即可。

### 方式二：本地开发构建
```bash
git clone https://github.com/sunshu/LogameePolish.git
cd LogameePolish
npm install

npm run dev     # 开发模式（热更新）
npm run build   # 构建生产包，输出至 .output/chrome-mv3
npm run zip     # 打包为 .zip 压缩包
```
