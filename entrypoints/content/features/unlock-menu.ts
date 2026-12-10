import type { UnlockContextMenuMode } from '../../../shared/types';

export interface UnlockMenuController {
  setMode: (mode: UnlockContextMenuMode) => void;
  destroy: () => void;
}

/**
 * 在捕获阶段抢先截断网站对 contextmenu 的禁止逻辑，同时保留浏览器默认右键菜单。
 */
export function createUnlockMenuFeature(
  initialMode: UnlockContextMenuMode,
): UnlockMenuController {
  let mode: UnlockContextMenuMode = initialMode;

  const handler = (e: MouseEvent) => {
    if (mode === 'off') return;
    if (mode === 'shift' && !e.shiftKey) return;

    // 清除可能挂在 document / body 上的内联拦截
    if (document.oncontextmenu) {
      document.oncontextmenu = null;
    }
    if (document.body?.oncontextmenu) {
      document.body.oncontextmenu = null;
    }
    // 阻止事件继续向下传播给站点自身的 contextmenu 监听，但不调用 preventDefault()
    e.stopImmediatePropagation();
  };

  window.addEventListener('contextmenu', handler, true);

  return {
    setMode(nextMode) {
      mode = nextMode;
    },
    destroy() {
      window.removeEventListener('contextmenu', handler, true);
    },
  };
}
