import type { BackgroundMessage } from '../../../shared/messaging';
import type { AutoScrollSettings } from '../../../shared/types';
import { findScrollContainer } from '../page-context';

export interface AutoScrollCallbacks {
  onStateChange: (running: boolean, direction: 1 | -1) => void;
  onToast: (message: string) => void;
}

export interface AutoScrollController {
  start: () => boolean;
  stop: (reasonToast?: string) => void;
  toggle: () => boolean;
  isRunning: () => boolean;
  getDirection: () => 1 | -1;
  updateSettings: (next: AutoScrollSettings) => void;
  handleBackgroundTick: () => void;
  onRouteChange: () => void;
  destroy: () => void;
}

export function createAutoScrollFeature(
  initialSettings: AutoScrollSettings,
  callbacks: AutoScrollCallbacks,
): AutoScrollController {
  let settings: AutoScrollSettings = { ...initialSettings };
  let running = false;
  let direction: 1 | -1 = 1;
  let container: HTMLElement | null = null;
  let rafId: number | null = null;
  let lastFrameTime = 0;
  let pixelRemainder = 0;

  const notifyBackground = () => {
    const msg: BackgroundMessage = {
      type: 'BG_SET_TAB_SCROLLING',
      running,
      keepAlive: settings.keepAliveInBackground,
      intervalMs: settings.backgroundIntervalMs,
    };
    chrome.runtime.sendMessage(msg).catch(() => {});
  };

  const applyDelta = (delta: number): boolean => {
    container = findScrollContainer(container);
    if (!container) return false;

    const maxScroll = container.scrollHeight - container.clientHeight;
    if (maxScroll <= 0) return false;

    const nextTop = container.scrollTop + delta * direction;

    // 触底检测
    if (direction === 1 && nextTop >= maxScroll - 1) {
      container.scrollTop = maxScroll;
      if (settings.onReachBottom === 'stop') {
        stop('已滚动到页面底部');
        return false;
      }
      if (settings.onReachBottom === 'loop') {
        container.scrollTop = 0;
        pixelRemainder = 0;
        return true;
      }
      if (settings.onReachBottom === 'bounce') {
        direction = -1;
        callbacks.onStateChange(running, direction);
        return true;
      }
    }

    // 触顶检测（往返模式）
    if (direction === -1 && nextTop <= 1) {
      container.scrollTop = 0;
      direction = 1;
      callbacks.onStateChange(running, direction);
      return true;
    }

    container.scrollTop = nextTop;
    return true;
  };

  const frameLoop = (now: number) => {
    if (!running) return;
    if (document.visibilityState === 'visible') {
      if (lastFrameTime > 0) {
        const dtSec = Math.min((now - lastFrameTime) / 1000, 0.1);
        const rawDelta = settings.speed * dtSec + pixelRemainder;
        const intDelta = Math.trunc(rawDelta);
        pixelRemainder = rawDelta - intDelta;
        if (intDelta !== 0) {
          applyDelta(intDelta);
        }
      }
      lastFrameTime = now;
    } else {
      lastFrameTime = 0;
      pixelRemainder = 0;
    }

    if (running) {
      rafId = requestAnimationFrame(frameLoop);
    }
  };

  const handleUserInteract = (e: Event) => {
    if (!running || !settings.pauseOnUserInteract) return;
    if (!e.isTrusted) return;

    // 忽略点击插件自身悬浮条（通过 composedPath 检查 Shadow Host）
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
    for (const node of path) {
      if (node instanceof HTMLElement && node.tagName.toLowerCase() === 'logamee-polish-bar') {
        return;
      }
    }

    if (e.type === 'keydown') {
      const ke = e as KeyboardEvent;
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (!scrollKeys.includes(ke.key)) return;
    }

    stop('检测到手动操作，已暂停自动滚动');
  };

  const bindInteractListeners = () => {
    window.addEventListener('wheel', handleUserInteract, { passive: true, capture: true });
    window.addEventListener('mousedown', handleUserInteract, { passive: true, capture: true });
    window.addEventListener('touchstart', handleUserInteract, { passive: true, capture: true });
    window.addEventListener('keydown', handleUserInteract, { passive: true, capture: true });
  };

  const unbindInteractListeners = () => {
    window.removeEventListener('wheel', handleUserInteract, true);
    window.removeEventListener('mousedown', handleUserInteract, true);
    window.removeEventListener('touchstart', handleUserInteract, true);
    window.removeEventListener('keydown', handleUserInteract, true);
  };

  const start = (): boolean => {
    container = findScrollContainer(container);
    if (!container) {
      callbacks.onToast('当前页面未找到可滚动区域');
      return false;
    }
    if (running) return true;

    running = true;
    lastFrameTime = 0;
    pixelRemainder = 0;
    bindInteractListeners();
    rafId = requestAnimationFrame(frameLoop);
    notifyBackground();
    callbacks.onStateChange(true, direction);
    callbacks.onToast('已开启自动滚动');
    return true;
  };

  const stop = (reasonToast?: string) => {
    if (!running) return;
    running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastFrameTime = 0;
    pixelRemainder = 0;
    unbindInteractListeners();
    notifyBackground();
    callbacks.onStateChange(false, direction);
    if (reasonToast) {
      callbacks.onToast(reasonToast);
    }
  };

  const toggle = (): boolean => {
    if (running) {
      stop('已暂停自动滚动');
      return false;
    }
    return start();
  };

  const handleBackgroundTick = () => {
    if (!running) return;
    // 仅在页面进入后台（rAF 挂起）时由后台心跳接管步进滚动
    if (document.visibilityState !== 'hidden') return;
    applyDelta(settings.backgroundStep);
  };

  const updateSettings = (next: AutoScrollSettings) => {
    const bgChanged =
      next.keepAliveInBackground !== settings.keepAliveInBackground ||
      next.backgroundIntervalMs !== settings.backgroundIntervalMs;
    settings = { ...next };
    if (running && bgChanged) {
      notifyBackground();
    }
  };

  const onRouteChange = () => {
    // 切换章节后释放旧容器引用，下次滚动自动重新绑定
    container = null;
    direction = 1;
    if (running) {
      stop('已切换章节，自动滚动已暂停');
    }
  };

  const destroy = () => {
    stop();
  };

  return {
    start,
    stop,
    toggle,
    isRunning: () => running,
    getDirection: () => direction,
    updateSettings,
    handleBackgroundTick,
    onRouteChange,
    destroy,
  };
}
