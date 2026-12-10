import type { LayoutPolishSettings } from '../../../shared/types';
import { parseCourseRoute } from '../page-context';

const STYLE_ID = 'logamee-polish-layout-style';

const LAYOUT_POLISH_CSS = `
/* =========================================================
   1. 默认隐藏右侧工具栏（鼠标贴近屏幕最右边缘时自动滑出）
   ========================================================= */
html[data-lp-hide-right="1"] [data-lp-region="right-dock"] {
  position: fixed !important;
  top: 64px !important;
  right: 0 !important;
  bottom: 72px !important;
  z-index: 45 !important;
  transform: translateX(calc(100% - 10px)) !important;
  opacity: 0.02 !important;
  border-radius: 14px 0 0 14px !important;
  box-shadow: -6px 4px 24px rgba(15, 23, 42, 0.14) !important;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease !important;
}

html[data-lp-hide-right="1"] [data-lp-region="right-dock"]:hover,
html[data-lp-hide-right="1"] [data-lp-region="right-dock"]:focus-within {
  transform: translateX(0) !important;
  opacity: 1 !important;
}

html[data-lp-hide-right="1"] [data-lp-region="right-toggle"] {
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity 0.2s ease !important;
}

/* =========================================================
   2. 美化左侧大纲栏（基于 #tour-desktop-outline 精确类名重构）
   ========================================================= */
html[data-lp-left-mode="polish"] #tour-desktop-outline,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', sans-serif !important;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease,
    background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease !important;
}

/* 穿透内部 .bg-main / .bg-card / .bg-gradient-to-t，让卡片底色生效 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .content-navigation,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .content-navigation,
html[data-lp-left-mode="polish"] #tour-desktop-outline .bg-main,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .bg-main,
html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-footer,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-footer {
  background: transparent !important;
  background-image: none !important;
}

/* 隐藏大纲右侧生硬的拖拽竖条（美化/收起模式下更干净） */
html[data-lp-left-mode="polish"] #tour-desktop-outline + [title="拖拽调整宽度"],
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline + [title="拖拽调整宽度"] {
  display: none !important;
}

/* 美化常驻：透明悬浮在正文卡片左侧留白区，hover 时浮现卡片底色（不加 backdrop-filter 以免影响左下角 fixed 用户卡） */
html[data-lp-left-mode="polish"] #tour-desktop-outline {
  position: fixed !important;
  top: 14vh !important;
  left: max(20px, calc(50% - var(--lp-reading-max-width, 1160px) / 2 - 404px)) !important;
  width: 360px !important;
  margin: 0 !important;
  height: fit-content !important;
  max-height: 70vh !important;
  z-index: 44 !important;
  border-radius: 16px !important;
  background-color: transparent !important;
  border: 1px solid transparent !important;
  box-shadow: none !important;
  opacity: 0.86 !important;
  overflow: visible !important;
  transition: opacity 0.2s ease, background-color 0.22s ease, border-color 0.22s ease,
    box-shadow 0.22s ease, left 0.2s ease !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline:hover,
html[data-lp-left-mode="polish"] #tour-desktop-outline:focus-within {
  opacity: 1 !important;
  background-color: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}

/* 窄屏保护：如果左侧留白放不下大纲，自动改为贴边隐藏（悬停滑出并带底色防透字） */
@media (max-width: 1580px) {
  html[data-lp-left-mode="polish"] #tour-desktop-outline {
    left: 0 !important;
    transform: translateX(calc(-100% + 14px)) !important;
    opacity: 0.05 !important;
    border-radius: 0 14px 14px 0 !important;
  }

  html[data-lp-left-mode="polish"] #tour-desktop-outline:hover,
  html[data-lp-left-mode="polish"] #tour-desktop-outline:focus-within {
    transform: translateX(0) !important;
    opacity: 1 !important;
    background-color: rgba(255, 255, 255, 0.94) !important;
    border-color: rgba(15, 23, 42, 0.08) !important;
    box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08) !important;
  }

  html.dark[data-lp-left-mode="polish"] #tour-desktop-outline:hover,
  html.dark[data-lp-left-mode="polish"] #tour-desktop-outline:focus-within,
  html[data-theme="dark"][data-lp-left-mode="polish"] #tour-desktop-outline:hover,
  html[data-theme="dark"][data-lp-left-mode="polish"] #tour-desktop-outline:focus-within {
    background-color: rgba(22, 27, 34, 0.95) !important;
    border-color: rgba(148, 163, 184, 0.16) !important;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.42) !important;
  }
}

/* 沉浸式自动收起：平时藏在屏幕最左边缘，鼠标靠近左边缘丝滑滑出 */
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline {
  position: fixed !important;
  top: 64px !important;
  left: 0 !important;
  height: fit-content !important;
  max-height: calc(100vh - 88px) !important;
  width: 280px !important;
  z-index: 46 !important;
  transform: translateX(calc(-100% + 12px)) !important;
  opacity: 0.02 !important;
  border-radius: 0 14px 14px 0 !important;
  background-color: rgba(237, 242, 247, 0.97) !important;
  border: 1px solid rgba(15, 23, 42, 0.1) !important;
  border-left: none !important;
  box-shadow: 12px 6px 32px rgba(15, 23, 42, 0.16) !important;
  backdrop-filter: blur(14px) !important;
  overflow: hidden !important;
}

html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline,
html[data-theme="dark"][data-lp-left-mode="auto-hide"] #tour-desktop-outline {
  background-color: rgba(22, 27, 34, 0.97) !important;
  border-color: rgba(148, 163, 184, 0.18) !important;
  box-shadow: 12px 6px 36px rgba(0, 0, 0, 0.5) !important;
}

html[data-lp-left-mode="auto-hide"] #tour-desktop-outline:hover,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline:focus-within {
  transform: translateX(0) !important;
  opacity: 1 !important;
}

/* 让内部 aside 跟随卡片自适应高度，不要强撑 100% */
html[data-lp-left-mode="polish"] #tour-desktop-outline > aside,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline > aside,
html[data-lp-left-mode="polish"] #tour-desktop-outline > aside > div,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline > aside > div {
  height: auto !important;
  max-height: inherit !important;
}

/* 顶部“大纲”标题区：平时极简透明，hover 时浮现淡底栏 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-header,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-header {
  padding-top: 8px !important;
  padding-bottom: 8px !important;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06) !important;
  background-color: transparent !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-header,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-header {
  border-bottom-color: rgba(148, 163, 184, 0.12) !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-header > div > div:first-child,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-header > div > div:first-child {
  display: none !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-title,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-title {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC',
    'Microsoft YaHei', sans-serif !important;
  font-size: 15px !important;
  text-align: left !important;
  letter-spacing: 0.05em !important;
  font-weight: 700 !important;
  color: #334155 !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-title,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-title {
  color: #cbd5e1 !important;
}

/* =========================================================
   PDF 书签树风格目录列表（清晰实线树干 + 节点圆点 + 高亮选中条）
   ========================================================= */
html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar {
  padding: 10px 10px 12px 10px !important;
  max-height: calc(100vh - 180px) !important;
}

/* 子章节容器：清晰可见的 PDF 目录树实线主干 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 {
  margin-top: 4px !important;
  margin-left: 11px !important;
  padding-left: 14px !important;
  border-left: 1.5px solid #cbd5e1 !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 {
  border-left-color: #334155 !important;
}

/* 目录条目：大屏舒适字号 + PDF 书签树排版 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item {
  position: relative !important;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC',
    'Microsoft YaHei', sans-serif !important;
  font-size: 16px !important;
  line-height: 1.5 !important;
  padding: 10px 12px !important;
  margin-bottom: 4px !important;
  border-radius: 10px !important;
  transition: background-color 0.14s ease, color 0.14s ease !important;
}

/* 子章节条目：实线分支 + 树节点小圆点 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item {
  padding: 9px 12px 9px 14px !important;
  font-size: 15px !important;
  margin-bottom: 5px !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::before,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 20px;
  width: 10px;
  height: 1.5px;
  background-color: #cbd5e1;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::after,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::after {
  content: '';
  position: absolute;
  left: -5px;
  top: 17px;
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background-color: #94a3b8;
  border: 1.5px solid #edf2f7;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::before,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::before {
  background-color: #334155;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::after,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item::after {
  background-color: #64748b;
  border-color: #161b22;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item[data-active="true"]::after,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item[data-active="true"]::after {
  background-color: #334155;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item[data-active="true"]::after,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item[data-active="true"]::after {
  background-color: #cbd5e1;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item > div[aria-hidden="true"],
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar .mt-1 .course-reading-outline-item > div[aria-hidden="true"] {
  display: none !important;
}

/* 书签激活态：低饱和中性灰/微透白圆角高亮，去掉弯折弧线 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item[data-active="true"],
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item[data-active="true"] {
  background-color: rgba(15, 23, 42, 0.065) !important;
  box-shadow: none !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item[data-active="true"],
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item[data-active="true"] {
  background-color: rgba(255, 255, 255, 0.075) !important;
  box-shadow: none !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item:hover,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item:hover {
  background-color: rgba(15, 23, 42, 0.045) !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item:hover,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item:hover {
  background-color: rgba(255, 255, 255, 0.05) !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-label,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-label {
  text-decoration: none !important;
  font-weight: 400 !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item[data-active="true"] .course-reading-outline-label,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item[data-active="true"] .course-reading-outline-label {
  color: #0f172a !important;
  font-weight: 600 !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-item[data-active="true"] .course-reading-outline-label,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-item[data-active="true"] .course-reading-outline-label {
  color: #f1f5f9 !important;
}

/* 底部用户信息栏（美化常驻模式）：独立固定在屏幕左下角，平时半透明，hover 时清晰展示 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-footer {
  position: fixed !important;
  left: 20px !important;
  bottom: 20px !important;
  width: 244px !important;
  z-index: 45 !important;
  display: block !important;
  max-height: none !important;
  padding: 10px 12px !important;
  border-radius: 14px !important;
  background-color: rgba(255, 255, 255, 0.88) !important;
  border: 1px solid rgba(15, 23, 42, 0.08) !important;
  box-shadow: 0 4px 18px rgba(15, 23, 42, 0.07) !important;
  backdrop-filter: blur(12px) !important;
  opacity: 0.32 !important;
  transition: opacity 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-footer,
html[data-theme="dark"][data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-footer {
  background-color: rgba(22, 27, 34, 0.9) !important;
  border-color: rgba(148, 163, 184, 0.16) !important;
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.36) !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-footer:hover,
html[data-lp-left-mode="polish"] #tour-desktop-outline .course-reading-outline-footer:focus-within {
  opacity: 1 !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12) !important;
}

/* 沉浸收起模式下，用户信息随抽屉一起 hover 展开 */
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .course-reading-outline-footer {
  display: block !important;
  max-height: 0 !important;
  opacity: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  overflow: hidden !important;
  border-top: 1px solid transparent !important;
  transition: max-height 0.24s ease, opacity 0.2s ease, padding 0.2s ease,
    border-color 0.2s ease !important;
}

html[data-lp-left-mode="auto-hide"] #tour-desktop-outline:hover .course-reading-outline-footer,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline:focus-within .course-reading-outline-footer {
  max-height: 140px !important;
  opacity: 1 !important;
  padding-top: 10px !important;
  padding-bottom: 10px !important;
  border-top-color: rgba(15, 23, 42, 0.08) !important;
}

html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline:hover .course-reading-outline-footer {
  border-top-color: rgba(148, 163, 184, 0.14) !important;
}

/* 左侧大纲柔和细滚动条 */
html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar::-webkit-scrollbar,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar::-webkit-scrollbar {
  width: 4px;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar::-webkit-scrollbar-track,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline .outline-scrollbar::-webkit-scrollbar-thumb,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline .outline-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(148, 163, 184, 0.28);
  border-radius: 9999px;
}

/* =========================================================
   3. 美化中间正文阅读卡片（浅色画布分层 + 舒适排版）
   ========================================================= */
html:not(.dark):not([data-theme="dark"])[data-lp-polish-reading="1"] #tour-main-content {
  background-color: #f3f5f8 !important;
  transition: background-color 0.2s ease !important;
}

html[data-lp-polish-reading="1"] #tour-main-content .typora-content {
  max-width: var(--lp-reading-max-width, 1160px) !important;
  margin-left: auto !important;
  margin-right: auto !important;
  border-radius: 18px !important;
  padding: 36px 48px !important;
  line-height: 1.85 !important;
  box-shadow: 0 2px 16px rgba(15, 23, 42, 0.05), 0 0 0 1px rgba(15, 23, 42, 0.04) !important;
  transition: max-width 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease !important;
}

html.dark[data-lp-polish-reading="1"] #tour-main-content .typora-content,
html[data-theme="dark"][data-lp-polish-reading="1"] #tour-main-content .typora-content {
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(148, 163, 184, 0.1) !important;
}

@media (max-width: 768px) {
  html[data-lp-polish-reading="1"] #tour-main-content .typora-content {
    padding: 20px 18px !important;
    border-radius: 12px !important;
  }
}

html[data-lp-polish-reading="1"] #tour-main-content .typora-content p {
  margin-top: 0.9em !important;
  margin-bottom: 0.9em !important;
  letter-spacing: 0.01em !important;
}

/* 替换原站右侧粗蓝滚动条为极细半透明 macOS 风格滚动条（浅色/深色均生效） */
html[data-lp-polish-reading="1"] #tour-main-content,
html[data-lp-polish-reading="1"] .content-scrollbar {
  scrollbar-width: thin !important;
  scrollbar-color: rgba(148, 163, 184, 0.32) transparent !important;
}

html[data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar,
html[data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar {
  width: 5px !important;
  height: 5px !important;
}

html[data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-track,
html[data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-track {
  background: transparent !important;
}

html[data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-thumb,
html[data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(148, 163, 184, 0.3) !important;
  border-radius: 9999px !important;
}

html[data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-thumb:hover,
html[data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(100, 116, 139, 0.52) !important;
}

html.dark[data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-thumb,
html.dark[data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-thumb,
html[data-theme="dark"][data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-thumb,
html[data-theme="dark"][data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(148, 163, 184, 0.22) !important;
}

html.dark[data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-thumb:hover,
html.dark[data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-thumb:hover,
html[data-theme="dark"][data-lp-polish-reading="1"] #tour-main-content::-webkit-scrollbar-thumb:hover,
html[data-theme="dark"][data-lp-polish-reading="1"] .content-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(148, 163, 184, 0.42) !important;
}
`;

export interface LayoutPolishController {
  update: (next: LayoutPolishSettings) => void;
  onRouteChange: () => void;
  destroy: () => void;
}

function clearRegionTags() {
  document.querySelectorAll('[data-lp-region]').forEach((el) => {
    el.removeAttribute('data-lp-region');
  });
}

/**
 * 基于 #tour-main-content 所在的 3 栏布局结构动态标记左侧大纲栏与右侧工具栏，
 * 不依赖容易变动的哈希类名。
 */
function tagLayoutRegions() {
  const mainEl = document.getElementById('tour-main-content');

  // 1. 优先精准匹配 #tour-desktop-outline（左侧大纲栏）
  const outlineEl = document.getElementById('tour-desktop-outline');
  if (outlineEl) {
    let target: HTMLElement = outlineEl;
    // 如果它的直接父节点只是单子节点包裹壳（且不包含主内容区），标记外层以免收起后残留空白占位
    const p = outlineEl.parentElement;
    if (
      p &&
      p !== document.body &&
      (!mainEl || (!p.contains(mainEl) && p !== mainEl.parentElement)) &&
      p.children.length === 1
    ) {
      target = p;
    }
    target.setAttribute('data-lp-region', 'left-sidebar');
  }

  if (!mainEl || !mainEl.parentElement) return;

  const parent = mainEl.parentElement;
  const children = Array.from(parent.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement,
  );
  const mainIndex = children.indexOf(mainEl);
  if (mainIndex === -1) return;

  // 兜底：若页面没有 #tour-desktop-outline，再按 #tour-main-content 左侧同级元素查找
  if (!outlineEl) {
    for (let i = 0; i < mainIndex; i++) {
      const el = children[i];
      const rect = el.getBoundingClientRect();
      if (rect.width >= 160 && rect.height >= 240) {
        el.setAttribute('data-lp-region', 'left-sidebar');
      }
    }
  }

  // 2. 标记 #tour-main-content 右侧的竖条工具栏（以及可能紧邻的小折叠按钮）
  let foundRightDock = false;
  for (let i = mainIndex + 1; i < children.length; i++) {
    const el = children[i];
    const rect = el.getBoundingClientRect();
    if (rect.height >= 200 && rect.width >= 32 && rect.width <= 120) {
      el.setAttribute('data-lp-region', 'right-dock');
      foundRightDock = true;
    } else if (rect.width > 0 && rect.width <= 40 && rect.height <= 80) {
      el.setAttribute('data-lp-region', 'right-toggle');
    }
  }

  // 兜底：如果右侧工具栏是挂在更外层或 fixed 定位在屏幕右边缘
  if (!foundRightDock) {
    const candidates = document.querySelectorAll('aside, nav, div');
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!(el instanceof HTMLElement)) continue;
      if (el.id === 'tour-main-content' || el.contains(mainEl) || mainEl.contains(el)) continue;
      if (el.tagName.toLowerCase() === 'logamee-polish-bar') continue;

      const rect = el.getBoundingClientRect();
      const nearRightEdge = rect.right >= window.innerWidth - 12 && rect.left >= window.innerWidth - 110;
      if (nearRightEdge && rect.width >= 36 && rect.width <= 96 && rect.height >= 280) {
        const buttonCount = el.querySelectorAll('button, [role="button"], svg').length;
        if (buttonCount >= 4) {
          el.setAttribute('data-lp-region', 'right-dock');
          break;
        }
      }
    }
  }
}

export function createLayoutPolishFeature(
  initial: LayoutPolishSettings,
): LayoutPolishController {
  let settings: LayoutPolishSettings = { ...initial };
  let tagTimer: ReturnType<typeof setTimeout> | null = null;

  const ensureStyleTag = () => {
    let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = LAYOUT_POLISH_CSS;
      (document.head || document.documentElement).appendChild(style);
    }
  };

  const applyAttributes = () => {
    const html = document.documentElement;
    const isCourse = parseCourseRoute().isCoursePage || Boolean(document.getElementById('tour-main-content'));

    if (!isCourse) {
      html.removeAttribute('data-lp-hide-right');
      html.removeAttribute('data-lp-left-mode');
      html.removeAttribute('data-lp-polish-reading');
      return;
    }

    ensureStyleTag();

    if (settings.hideRightDock) {
      html.setAttribute('data-lp-hide-right', '1');
    } else {
      html.removeAttribute('data-lp-hide-right');
    }

    if (settings.leftSidebarMode && settings.leftSidebarMode !== 'off') {
      html.setAttribute('data-lp-left-mode', settings.leftSidebarMode);
    } else {
      html.removeAttribute('data-lp-left-mode');
    }

    if (settings.polishReadingArea) {
      html.setAttribute('data-lp-polish-reading', '1');
      html.style.setProperty(
        '--lp-reading-max-width',
        `${settings.readingMaxWidth || 1160}px`,
      );
    } else {
      html.removeAttribute('data-lp-polish-reading');
      html.style.removeProperty('--lp-reading-max-width');
    }
  };

  const scheduleTagging = () => {
    if (tagTimer) clearTimeout(tagTimer);
    tagTimer = setTimeout(() => {
      tagLayoutRegions();
      applyAttributes();
    }, 250);
  };

  const observer = new MutationObserver(() => {
    const hasMainOrOutline =
      Boolean(document.getElementById('tour-main-content')) ||
      Boolean(document.getElementById('tour-desktop-outline'));
    if (
      hasMainOrOutline &&
      (!document.querySelector('[data-lp-region="left-sidebar"]') ||
        !document.querySelector('[data-lp-region="right-dock"]'))
    ) {
      scheduleTagging();
    }
  });

  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true,
  });

  scheduleTagging();

  return {
    update(next) {
      settings = { ...next };
      tagLayoutRegions();
      applyAttributes();
    },
    onRouteChange() {
      clearRegionTags();
      scheduleTagging();
    },
    destroy() {
      if (tagTimer) clearTimeout(tagTimer);
      observer.disconnect();
      clearRegionTags();
      const html = document.documentElement;
      html.removeAttribute('data-lp-hide-right');
      html.removeAttribute('data-lp-left-mode');
      html.removeAttribute('data-lp-polish-reading');
      html.style.removeProperty('--lp-reading-max-width');
      document.getElementById(STYLE_ID)?.remove();
    },
  };
}
