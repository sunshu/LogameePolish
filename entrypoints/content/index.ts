import './style.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import type { ContentMessage, ContentResponse } from '../../shared/messaging';
import {
  getSettings,
  onReadLaterChange,
  onSettingsChange,
  saveSettings,
} from '../../shared/storage';
import {
  DEFAULT_SETTINGS,
  type PageInfo,
  type PolishSettings,
} from '../../shared/types';
import { FloatingBar } from './FloatingBar';
import { createAutoScrollFeature } from './features/auto-scroll';
import { createDarkPolishFeature } from './features/dark-polish';
import { createLayoutPolishFeature } from './features/layout-polish';
import {
  isCurrentPageSaved,
  saveCurrentPageToReadLater,
  scrollToPositionWithRetry,
  tryRestorePendingReadLater,
} from './features/read-later';
import { createUnlockMenuFeature } from './features/unlock-menu';
import {
  computeScrollProgress,
  extractPageTitle,
  findScrollContainer,
  parseCourseRoute,
} from './page-context';

export default defineContentScript({
  matches: ['https://www.logamee.com/*', 'https://logamee.com/*'],
  runAt: 'document_start',
  cssInjectionMode: 'ui',

  async main(ctx) {
    // 1. 最早阶段挂载右键恢复，确保抢在网站脚本之前拦截
    const unlockMenu = createUnlockMenuFeature(DEFAULT_SETTINGS.unlockContextMenu);

    let settings: PolishSettings = await getSettings();
    unlockMenu.setMode(settings.unlockContextMenu);

    // 等待 DOM 就绪再挂载 UI 与初始化功能
    if (document.readyState === 'loading') {
      await new Promise<void>((resolve) => {
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
      });
    }

    // 2. 悬浮条 React 状态桥接（含深色模式自动检测）
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const resolveIsDark = (theme: PolishSettings['theme']): boolean => {
      if (theme === 'dark') return true;
      if (theme === 'light') return false;
      const html = document.documentElement;
      if (html.classList.contains('dark') || html.getAttribute('data-theme') === 'dark') {
        return true;
      }
      if (html.classList.contains('light') || html.getAttribute('data-theme') === 'light') {
        return false;
      }
      return mediaQuery.matches;
    };

    let toastTimer: ReturnType<typeof setTimeout> | null = null;
    let uiState = {
      visible: settings.showFloatingBar,
      isDark: resolveIsDark(settings.theme),
      isScrolling: false,
      isSaved: await isCurrentPageSaved(),
      toast: null as string | null,
    };
    let renderFloatingBar: (() => void) | null = null;

    const syncTheme = () => {
      const nextDark = resolveIsDark(settings.theme);
      if (nextDark !== uiState.isDark) {
        uiState.isDark = nextDark;
        renderFloatingBar?.();
      }
    };

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });
    mediaQuery.addEventListener('change', syncTheme);

    const showToast = (message: string) => {
      uiState.toast = message;
      renderFloatingBar?.();
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        uiState.toast = null;
        renderFloatingBar?.();
      }, 2200);
    };

    const syncSavedState = async () => {
      uiState.isSaved = await isCurrentPageSaved();
      renderFloatingBar?.();
    };

    // 3. 初始化自动滚动、网站夜间护眼优化与布局美化
    const darkPolish = createDarkPolishFeature(settings.darkPolish);
    const layoutPolish = createLayoutPolishFeature(settings.layoutPolish);
    const autoScroll = createAutoScrollFeature(settings.autoScroll, {
      onStateChange: (running) => {
        uiState.isScrolling = running;
        renderFloatingBar?.();
      },
      onToast: showToast,
    });

    const handleSaveCurrentPage = async () => {
      const saved = await saveCurrentPageToReadLater();
      uiState.isSaved = true;
      renderFloatingBar?.();
      showToast(`已加入稍后阅读（进度 ${saved.progress}%）`);
      return saved;
    };

    const handleScrollToTop = () => {
      const el = findScrollContainer();
      if (el) {
        el.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    // 4. 挂载 Shadow DOM 悬浮条（overlay 模式彻底脱离 body 文档流）
    const ui = await createShadowRootUi(ctx, {
      name: 'logamee-polish-bar',
      position: 'overlay',
      anchor: 'body',
      zIndex: 2147483640,
      onMount: (container) => {
        const wrapper = document.createElement('div');
        container.append(wrapper);
        const root = ReactDOM.createRoot(wrapper);

        renderFloatingBar = () => {
          const shouldShow =
            uiState.visible &&
            (parseCourseRoute().isCoursePage || Boolean(findScrollContainer()));

          root.render(
            React.createElement(FloatingBar, {
              visible: shouldShow,
              isDark: uiState.isDark,
              isScrolling: uiState.isScrolling,
              isSaved: uiState.isSaved,
              toast: uiState.toast,
              onToggleScroll: () => autoScroll.toggle(),
              onSaveReadLater: () => {
                void handleSaveCurrentPage();
              },
              onScrollTop: handleScrollToTop,
            }),
          );
        };

        renderFloatingBar();
        return root;
      },
      onRemove: (root) => {
        renderFloatingBar = null;
        root?.unmount();
      },
    });
    ui.mount();

    // 5. 监听设置与稍后阅读列表变更（热生效）
    const unsubSettings = onSettingsChange((next) => {
      settings = next;
      unlockMenu.setMode(next.unlockContextMenu);
      autoScroll.updateSettings(next.autoScroll);
      darkPolish.update(next.darkPolish);
      layoutPolish.update(next.layoutPolish);
      uiState.visible = next.showFloatingBar;
      uiState.isDark = resolveIsDark(next.theme);
      renderFloatingBar?.();
    });

    const unsubReadLater = onReadLaterChange(() => {
      void syncSavedState();
    });

    // 6. 快捷键监听（Alt+S 自动滚动，Alt+B 稍后阅读，Alt+-/= 调速，Alt+T 切换白天/黑夜）
    const SPEED_STEP = 20;
    const MIN_SPEED = 20;
    const MAX_SPEED = 300;

    const toggleSiteDayNight = () => {
      const candidates = Array.from(
        document.querySelectorAll('button, [role="button"]'),
      ) as HTMLElement[];

      const keywords = ['暗黑', '深色', '夜间', '黑夜', '浅色', '日间', '亮色', '白天'];
      const themeBtn = candidates.find((el) => {
        if (el.closest('logamee-polish-bar')) return false;
        const text = (el.textContent || '').trim();
        const title = el.getAttribute('title') || el.getAttribute('aria-label') || '';
        return keywords.some(
          (k) => text === k || (text.length <= 6 && text.includes(k)) || title.includes(k),
        );
      });

      if (themeBtn) {
        themeBtn.click();
      } else {
        document.documentElement.classList.toggle('dark');
      }

      setTimeout(() => {
        const html = document.documentElement;
        const isDark =
          html.classList.contains('dark') ||
          html.getAttribute('data-theme') === 'dark' ||
          document.body?.classList.contains('dark');
        showToast(isDark ? '已切换至黑夜模式' : '已切换至白天模式');
      }, 60);
    };

    const adjustScrollSpeed = async (delta: number) => {
      const currentSpeed = settings.autoScroll.speed;
      const nextSpeed = Math.min(MAX_SPEED, Math.max(MIN_SPEED, currentSpeed + delta));
      if (nextSpeed === currentSpeed) {
        showToast(
          delta < 0
            ? `已是最慢速度（${MIN_SPEED} px/秒）`
            : `已是最快速度（${MAX_SPEED} px/秒）`,
        );
        return;
      }
      settings = await saveSettings({ autoScroll: { speed: nextSpeed } });
      autoScroll.updateSettings(settings.autoScroll);
      showToast(`滚动速度：${nextSpeed} px/秒`);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      // 减速：Alt + -（主键盘或小键盘）
      if (e.key === '-' || e.code === 'Minus' || e.code === 'NumpadSubtract') {
        e.preventDefault();
        void adjustScrollSpeed(-SPEED_STEP);
        return;
      }

      // 加速：Alt + = 或 Alt + +（主键盘或小键盘）
      if (e.key === '=' || e.key === '+' || e.code === 'Equal' || e.code === 'NumpadAdd') {
        e.preventDefault();
        void adjustScrollSpeed(SPEED_STEP);
        return;
      }

      if (e.shiftKey) return;

      const key = e.key.toLowerCase();
      if (key === 's') {
        e.preventDefault();
        autoScroll.toggle();
      } else if (key === 'b') {
        e.preventDefault();
        void handleSaveCurrentPage();
      } else if (key === 't') {
        e.preventDefault();
        toggleSiteDayNight();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    // 7. SPA 路由变化监听（支持 /course-learning/22/1619 -> 22/1620 切换）
    let lastHref = window.location.href;
    const checkRouteChange = () => {
      if (window.location.href === lastHref) return;
      lastHref = window.location.href;
      autoScroll.onRouteChange();
      layoutPolish.onRouteChange();
      void syncSavedState();
      void tryRestorePendingReadLater(showToast);
      // 给 SPA 一点渲染时间再刷新悬浮条显隐
      setTimeout(() => renderFloatingBar?.(), 400);
    };

    window.addEventListener('popstate', checkRouteChange);
    const routeCheckTimer = setInterval(checkRouteChange, 800);

    // 首次进入页面尝试恢复「稍后阅读」滚动位置
    void tryRestorePendingReadLater(showToast);

    // 8. 构建当前页面信息
    const buildPageInfo = async (): Promise<PageInfo> => {
      const el = findScrollContainer();
      const route = parseCourseRoute();
      const saved = await isCurrentPageSaved();
      return {
        isLogamee: true,
        isCoursePage: route.isCoursePage,
        courseId: route.courseId,
        lessonId: route.lessonId,
        url: window.location.href,
        title: extractPageTitle(),
        scrollTop: Math.round(el?.scrollTop ?? 0),
        scrollHeight: Math.round(el?.scrollHeight ?? 0),
        clientHeight: Math.round(el?.clientHeight ?? 0),
        progress: computeScrollProgress(el),
        hasScrollContainer: Boolean(el),
        isScrolling: autoScroll.isRunning(),
        scrollDirection: autoScroll.getDirection(),
        isSaved: saved,
      };
    };

    // 9. 消息监听（来自 Popup / Background）
    const onMessage = (
      message: ContentMessage,
      _sender: chrome.runtime.MessageSender,
      sendResponse: (res: ContentResponse) => void,
    ) => {
      if (message.type === 'GET_PAGE_INFO') {
        buildPageInfo()
          .then((pageInfo) => sendResponse({ ok: true, pageInfo }))
          .catch((err) => sendResponse({ ok: false, error: String(err) }));
        return true;
      }

      if (message.type === 'TOGGLE_SCROLL') {
        autoScroll.toggle();
        buildPageInfo()
          .then((pageInfo) => sendResponse({ ok: true, pageInfo }))
          .catch((err) => sendResponse({ ok: false, error: String(err) }));
        return true;
      }

      if (message.type === 'SET_SCROLLING') {
        if (message.running) {
          autoScroll.start();
        } else {
          autoScroll.stop('已暂停自动滚动');
        }
        buildPageInfo()
          .then((pageInfo) => sendResponse({ ok: true, pageInfo }))
          .catch((err) => sendResponse({ ok: false, error: String(err) }));
        return true;
      }

      if (message.type === 'SAVE_CURRENT_PAGE') {
        handleSaveCurrentPage()
          .then(async (savedItem) => {
            const pageInfo = await buildPageInfo();
            sendResponse({ ok: true, savedItem, pageInfo });
          })
          .catch((err) => sendResponse({ ok: false, error: String(err) }));
        return true;
      }

      if (message.type === 'SCROLL_TO_TOP') {
        handleScrollToTop();
        sendResponse({ ok: true });
        return false;
      }

      if (message.type === 'SCROLL_TO_POSITION') {
        scrollToPositionWithRetry(message.scrollTop, () => {
          showToast('已跳转到上次阅读位置');
        });
        sendResponse({ ok: true });
        return false;
      }

      if (message.type === 'BG_SCROLL_TICK') {
        autoScroll.handleBackgroundTick();
        sendResponse({ ok: true });
        return false;
      }

      return false;
    };

    chrome.runtime.onMessage.addListener(onMessage);

    ctx.onInvalidated(() => {
      clearInterval(routeCheckTimer);
      themeObserver.disconnect();
      mediaQuery.removeEventListener('change', syncTheme);
      window.removeEventListener('popstate', checkRouteChange);
      window.removeEventListener('keydown', onKeyDown);
      chrome.runtime.onMessage.removeListener(onMessage);
      unsubSettings();
      unsubReadLater();
      layoutPolish.destroy();
      darkPolish.destroy();
      autoScroll.destroy();
      unlockMenu.destroy();
    });
  },
});
