import type { BackgroundMessage, ContentMessage } from '../shared/messaging';

interface ActiveScrollTask {
  timer: ReturnType<typeof setInterval>;
  intervalMs: number;
}

const CONTEXT_MENU_ID = 'logamee-polish-add-read-later';
const PENDING_RESTORE_KEY = 'logamee_polish_pending_restore';

export default defineBackground(() => {
  const activeTabs = new Map<number, ActiveScrollTask>();

  const stopTabTask = (tabId: number) => {
    const task = activeTabs.get(tabId);
    if (task) {
      clearInterval(task.timer);
      activeTabs.delete(tabId);
    }
    chrome.tabs.update(tabId, { autoDiscardable: true }).catch(() => {});
  };

  const startTabTask = (tabId: number, keepAlive: boolean, intervalMs: number) => {
    stopTabTask(tabId);
    if (!keepAlive) return;

    const safeInterval = Math.max(250, Math.min(intervalMs || 1000, 10000));
    chrome.tabs.update(tabId, { autoDiscardable: false }).catch(() => {});

    const timer = setInterval(() => {
      const msg: ContentMessage = { type: 'BG_SCROLL_TICK' };
      chrome.tabs.sendMessage(tabId, msg).catch(() => {
        // Tab closed or content script unavailable
        stopTabTask(tabId);
      });
    }, safeInterval);

    activeTabs.set(tabId, { timer, intervalMs: safeInterval });
  };

  // Register right-click menu for Logamee pages
  const setupContextMenu = () => {
    chrome.contextMenus.removeAll(() => {
      chrome.contextMenus.create({
        id: CONTEXT_MENU_ID,
        title: '添加进稍后阅读（Logamee Polish）',
        contexts: ['page', 'selection'],
        documentUrlPatterns: ['https://www.logamee.com/*', 'https://logamee.com/*'],
      });
    });
  };

  chrome.runtime.onInstalled.addListener(setupContextMenu);
  chrome.runtime.onStartup.addListener(setupContextMenu);

  chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId !== CONTEXT_MENU_ID || !tab?.id) return;
    const msg: ContentMessage = { type: 'SAVE_CURRENT_PAGE' };
    chrome.tabs.sendMessage(tab.id, msg).catch(() => {});
  });

  chrome.tabs.onRemoved.addListener((tabId) => {
    stopTabTask(tabId);
  });

  chrome.runtime.onMessage.addListener((message: BackgroundMessage, sender, sendResponse) => {
    if (message.type === 'BG_SET_TAB_SCROLLING') {
      const tabId = sender.tab?.id;
      if (tabId !== undefined) {
        if (message.running && message.keepAlive) {
          startTabTask(tabId, true, message.intervalMs);
        } else {
          stopTabTask(tabId);
        }
      }
      sendResponse({ ok: true });
      return false;
    }

    if (message.type === 'BG_OPEN_READ_LATER') {
      const { item } = message;
      (async () => {
        // Persist a short-lived restore hint so SPA hydration can jump to scrollTop
        await chrome.storage.local.set({
          [PENDING_RESTORE_KEY]: {
            id: item.id,
            url: item.url,
            scrollTop: item.scrollTop,
            expiresAt: Date.now() + 20_000,
          },
        });

        // Reuse existing tab if already open on the exact URL
        const existingTabs = await chrome.tabs.query({ url: item.url });
        const targetTab = existingTabs[0];
        if (targetTab?.id !== undefined) {
          await chrome.tabs.update(targetTab.id, { active: true });
          if (targetTab.windowId !== undefined) {
            await chrome.windows.update(targetTab.windowId, { focused: true }).catch(() => {});
          }
          const msg: ContentMessage = {
            type: 'SCROLL_TO_POSITION',
            scrollTop: item.scrollTop,
          };
          chrome.tabs.sendMessage(targetTab.id, msg).catch(() => {});
        } else {
          await chrome.tabs.create({ url: item.url, active: true });
        }
        sendResponse({ ok: true });
      })();
      return true;
    }

    return false;
  });
});
