import { getReadLaterList, upsertReadLaterItem } from '../../../shared/storage';
import type { ReadLaterItem } from '../../../shared/types';
import {
  computeScrollProgress,
  extractPageTitle,
  findScrollContainer,
  getPageKey,
  parseCourseRoute,
} from '../page-context';

const PENDING_RESTORE_KEY = 'logamee_polish_pending_restore';

interface PendingRestore {
  id: string;
  url: string;
  scrollTop: number;
  expiresAt: number;
}

export async function saveCurrentPageToReadLater(): Promise<ReadLaterItem> {
  const el = findScrollContainer();
  const route = parseCourseRoute();
  const scrollTop = Math.round(el?.scrollTop ?? 0);
  const progress = computeScrollProgress(el);

  const item: ReadLaterItem = {
    id: getPageKey(),
    url: window.location.href,
    title: extractPageTitle(),
    courseId: route.courseId,
    lessonId: route.lessonId,
    scrollTop,
    progress,
    savedAt: Date.now(),
  };

  await upsertReadLaterItem(item);
  return item;
}

export async function isCurrentPageSaved(): Promise<boolean> {
  const id = getPageKey();
  const list = await getReadLaterList();
  return list.some((item) => item.id === id);
}

export function scrollToPositionWithRetry(targetScrollTop: number, onDone?: () => void) {
  if (targetScrollTop <= 0) {
    onDone?.();
    return;
  }

  let attempts = 0;
  const maxAttempts = 20; // 最多等待 ~4 秒让 SPA 课程内容渲染完

  const tryScroll = () => {
    attempts++;
    const el = findScrollContainer();
    if (el && el.scrollHeight > el.clientHeight + 10) {
      el.scrollTop = targetScrollTop;
      // 如果内容还在动态撑开，差值较大时再重试几次
      if (Math.abs(el.scrollTop - targetScrollTop) <= 40 || attempts >= maxAttempts) {
        onDone?.();
        return;
      }
    }
    if (attempts < maxAttempts) {
      setTimeout(tryScroll, 200);
    }
  };

  tryScroll();
}

export async function tryRestorePendingReadLater(onToast?: (msg: string) => void) {
  const res = await chrome.storage.local.get(PENDING_RESTORE_KEY);
  const pending = res[PENDING_RESTORE_KEY] as PendingRestore | undefined;
  if (!pending) return;

  if (Date.now() > pending.expiresAt) {
    await chrome.storage.local.remove(PENDING_RESTORE_KEY);
    return;
  }

  const currentId = getPageKey();
  if (pending.id !== currentId && pending.url !== window.location.href) {
    return;
  }

  await chrome.storage.local.remove(PENDING_RESTORE_KEY);
  scrollToPositionWithRetry(pending.scrollTop, () => {
    if (pending.scrollTop > 0) {
      onToast?.('已恢复到上次阅读位置');
    }
  });
}
