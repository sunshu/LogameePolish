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
   2. 美化左侧大纲栏（悬浮磨砂目录卡片 + 沉浸式自动收起）
   ========================================================= */
html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"],
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"],
html[data-lp-left-mode="polish"] #tour-desktop-outline,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', sans-serif !important;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease,
    background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease !important;
}

/* 穿透大纲内部的纯白背景，让磨砂卡片底色生效 */
html[data-lp-left-mode="polish"] #tour-desktop-outline > div,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline > div,
html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] .bg-card,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] .bg-card,
html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] .bg-white,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] .bg-white {
  background-color: transparent !important;
}

/* 美化常驻：悬浮圆角磨砂卡片，告别贴边死板白墙 */
html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] {
  margin: 14px 0 14px 14px !important;
  height: calc(100% - 28px) !important;
  border-radius: 16px !important;
  background-color: rgba(255, 255, 255, 0.86) !important;
  border: 1px solid rgba(15, 23, 42, 0.06) !important;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04) !important;
  backdrop-filter: blur(12px) !important;
  overflow: hidden !important;
}

html.dark[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"],
html[data-theme="dark"][data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] {
  background-color: rgba(26, 30, 38, 0.9) !important;
  border-color: rgba(148, 163, 184, 0.12) !important;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.32) !important;
}

/* 沉浸式自动收起：平时藏在最左侧边缘，鼠标靠近左边缘丝滑滑出 */
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] {
  position: fixed !important;
  top: 60px !important;
  left: 0 !important;
  bottom: 18px !important;
  height: auto !important;
  width: 276px !important;
  z-index: 46 !important;
  transform: translateX(calc(-100% + 12px)) !important;
  opacity: 0.02 !important;
  border-radius: 0 16px 16px 0 !important;
  background-color: rgba(255, 255, 255, 0.94) !important;
  border: 1px solid rgba(15, 23, 42, 0.08) !important;
  border-left: none !important;
  box-shadow: 12px 6px 32px rgba(15, 23, 42, 0.14) !important;
  backdrop-filter: blur(14px) !important;
  overflow: hidden !important;
}

html.dark[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"],
html[data-theme="dark"][data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] {
  background-color: rgba(22, 26, 34, 0.95) !important;
  border-color: rgba(148, 163, 184, 0.16) !important;
  box-shadow: 12px 6px 36px rgba(0, 0, 0, 0.48) !important;
}

html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"]:hover,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"]:focus-within {
  transform: translateX(0) !important;
  opacity: 1 !important;
}

/* 目录条目：现代无衬线字号、柔和圆角悬浮与呼吸感 */
html[data-lp-left-mode="polish"] #tour-desktop-outline a,
html[data-lp-left-mode="polish"] #tour-desktop-outline button,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline a,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline button {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC',
    'Microsoft YaHei', sans-serif !important;
  border-radius: 8px !important;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline li,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline li {
  margin-top: 2px !important;
  margin-bottom: 2px !important;
}

html[data-lp-left-mode="polish"] #tour-desktop-outline a:hover,
html[data-lp-left-mode="auto-hide"] #tour-desktop-outline a:hover {
  background-color: rgba(15, 23, 42, 0.05) !important;
}

html.dark[data-lp-left-mode="polish"] #tour-desktop-outline a:hover,
html.dark[data-lp-left-mode="auto-hide"] #tour-desktop-outline a:hover {
  background-color: rgba(148, 163, 184, 0.12) !important;
}

/* 弱化大纲底部的个人信息/退出栏，悬停时恢复清晰 */
html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] > div:last-child,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] > div:last-child {
  opacity: 0.25;
  transition: opacity 0.2s ease;
}

html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] > div:last-child:hover,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] > div:last-child:hover {
  opacity: 1;
}

/* 左侧大纲柔和细滚动条 */
html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] *::-webkit-scrollbar,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] *::-webkit-scrollbar {
  width: 4px;
}

html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] *::-webkit-scrollbar-track,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] *::-webkit-scrollbar-track {
  background: transparent;
}

html[data-lp-left-mode="polish"] [data-lp-region="left-sidebar"] *::-webkit-scrollbar-thumb,
html[data-lp-left-mode="auto-hide"] [data-lp-region="left-sidebar"] *::-webkit-scrollbar-thumb {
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
