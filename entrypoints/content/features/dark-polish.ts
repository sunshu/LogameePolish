import type { DarkPolishSettings } from '../../../shared/types';

const STYLE_ID = 'logamee-polish-dark-style';

const DARK_POLISH_CSS = `
/* ===== Logamee Polish 夜间护眼预设变量 ===== */
html[data-lp-dark-active="1"][data-lp-dark-preset="soft"] {
  --lp-bg-main: #181b20;
  --lp-bg-card: #1f242c;
  --lp-bg-elevated: #262c36;
  --lp-text-body: #cdd6e2;
  --lp-text-heading: #e4ebf5;
  --lp-text-muted: #93a0b2;
  --lp-link: #7cc4fa;
  --lp-border: rgba(148, 163, 184, 0.16);
  --lp-code-bg: #161a20;
  --lp-quote-bg: rgba(148, 163, 184, 0.08);
  --lp-thumb: rgba(148, 163, 184, 0.28);
  --lp-thumb-hover: rgba(148, 163, 184, 0.45);
}

html[data-lp-dark-active="1"][data-lp-dark-preset="warm"] {
  --lp-bg-main: #1b1917;
  --lp-bg-card: #24211e;
  --lp-bg-elevated: #2c2824;
  --lp-text-body: #dad2c6;
  --lp-text-heading: #eee7dc;
  --lp-text-muted: #a69c8e;
  --lp-link: #e5b567;
  --lp-border: rgba(214, 199, 178, 0.15);
  --lp-code-bg: #181614;
  --lp-quote-bg: rgba(214, 199, 178, 0.08);
  --lp-thumb: rgba(214, 199, 178, 0.25);
  --lp-thumb-hover: rgba(214, 199, 178, 0.42);
}

html[data-lp-dark-active="1"][data-lp-dark-preset="forest"] {
  --lp-bg-main: #131b19;
  --lp-bg-card: #1a2421;
  --lp-bg-elevated: #212e2a;
  --lp-text-body: #c9d8d3;
  --lp-text-heading: #e2eee9;
  --lp-text-muted: #8ea69e;
  --lp-link: #6ee7b7;
  --lp-border: rgba(148, 196, 178, 0.16);
  --lp-code-bg: #111816;
  --lp-quote-bg: rgba(110, 231, 183, 0.07);
  --lp-thumb: rgba(148, 196, 178, 0.26);
  --lp-thumb-hover: rgba(148, 196, 178, 0.44);
}

/* ===== 仅在夜间护眼激活时柔和覆盖正文阅读区 ===== */
html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content,
html[data-lp-dark-active="1"][data-lp-dark-preset] .bg-main {
  background-color: var(--lp-bg-main) !important;
  transition: background-color 0.2s ease;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content .typora-content,
html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content .bg-card {
  background-color: var(--lp-bg-card) !important;
  color: var(--lp-text-body) !important;
  border-color: var(--lp-border) !important;
  transition: background-color 0.2s ease, color 0.2s ease;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content p,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content li,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content td,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content th {
  color: var(--lp-text-body) !important;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content h1,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content h2,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content h3,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content h4,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content strong {
  color: var(--lp-text-heading) !important;
}

/* 黑夜模式下去掉 h2 刺眼的亮蓝背景块，改为极简下划线排版 */
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content h2 {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
  padding-bottom: 8px !important;
  border-radius: 0 !important;
  border-bottom: 1px solid var(--lp-border) !important;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content a {
  color: var(--lp-link) !important;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content blockquote {
  background-color: var(--lp-quote-bg) !important;
  border-left-color: var(--lp-link) !important;
  color: var(--lp-text-muted) !important;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content pre {
  background-color: var(--lp-code-bg) !important;
  border: 1px solid var(--lp-border) !important;
  border-radius: 10px !important;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content :not(pre) > code {
  background-color: var(--lp-bg-elevated) !important;
  border: 1px solid var(--lp-border) !important;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content hr,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content table,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content th,
html[data-lp-dark-active="1"][data-lp-dark-preset] .typora-content td {
  border-color: var(--lp-border) !important;
}

/* 柔和暗色滚动条 */
html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content::-webkit-scrollbar,
html[data-lp-dark-active="1"][data-lp-dark-preset] .content-scrollbar::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content::-webkit-scrollbar-track,
html[data-lp-dark-active="1"][data-lp-dark-preset] .content-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content::-webkit-scrollbar-thumb,
html[data-lp-dark-active="1"][data-lp-dark-preset] .content-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--lp-thumb);
  border-radius: 9999px;
}

html[data-lp-dark-active="1"][data-lp-dark-preset] #tour-main-content::-webkit-scrollbar-thumb:hover,
html[data-lp-dark-active="1"][data-lp-dark-preset] .content-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: var(--lp-thumb-hover);
}

/* ===== 夜间模式下图片自动降亮防刺眼（悬停恢复原图） ===== */
html[data-lp-dark-active="1"][data-lp-dim-images="1"] .typora-content img {
  filter: brightness(0.86) contrast(0.96);
  transition: filter 0.2s ease, opacity 0.2s ease;
}

html[data-lp-dark-active="1"][data-lp-dim-images="1"] .typora-content img:hover {
  filter: none;
}
`;

export interface DarkPolishController {
  update: (next: DarkPolishSettings) => void;
  destroy: () => void;
}

function isSiteInDarkMode(): boolean {
  const html = document.documentElement;
  if (html.classList.contains('dark') || html.getAttribute('data-theme') === 'dark') {
    return true;
  }
  if (html.classList.contains('light') || html.getAttribute('data-theme') === 'light') {
    return false;
  }
  if (document.body?.classList.contains('dark')) {
    return true;
  }
  return false;
}

export function createDarkPolishFeature(
  initial: DarkPolishSettings,
): DarkPolishController {
  let settings: DarkPolishSettings = { ...initial };

  const ensureStyleTag = () => {
    let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = DARK_POLISH_CSS;
      (document.head || document.documentElement).appendChild(style);
    }
  };

  const apply = () => {
    const html = document.documentElement;
    const siteDark = isSiteInDarkMode();

    if (!siteDark || (settings.preset === 'off' && !settings.dimImages)) {
      html.removeAttribute('data-lp-dark-active');
      html.removeAttribute('data-lp-dark-preset');
      html.removeAttribute('data-lp-dim-images');
      return;
    }

    ensureStyleTag();
    html.setAttribute('data-lp-dark-active', '1');

    if (settings.preset !== 'off') {
      html.setAttribute('data-lp-dark-preset', settings.preset);
    } else {
      html.removeAttribute('data-lp-dark-preset');
    }

    if (settings.dimImages) {
      html.setAttribute('data-lp-dim-images', '1');
    } else {
      html.removeAttribute('data-lp-dim-images');
    }
  };

  const observer = new MutationObserver(apply);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class', 'data-theme'],
  });

  apply();

  return {
    update(next) {
      settings = { ...next };
      apply();
    },
    destroy() {
      observer.disconnect();
      const html = document.documentElement;
      html.removeAttribute('data-lp-dark-active');
      html.removeAttribute('data-lp-dark-preset');
      html.removeAttribute('data-lp-dim-images');
      document.getElementById(STYLE_ID)?.remove();
    },
  };
}
