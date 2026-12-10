export interface ParsedCourseRoute {
  isCoursePage: boolean;
  courseId?: string;
  lessonId?: string;
}

const COURSE_PATH_RE = /^\/course-learning\/(\d+)\/(\d+)/;

export function parseCourseRoute(pathname: string = window.location.pathname): ParsedCourseRoute {
  const match = pathname.match(COURSE_PATH_RE);
  if (!match) {
    return { isCoursePage: false };
  }
  return {
    isCoursePage: true,
    courseId: match[1],
    lessonId: match[2],
  };
}

export function getPageKey(): string {
  const route = parseCourseRoute();
  if (route.isCoursePage && route.courseId && route.lessonId) {
    return `course-${route.courseId}-${route.lessonId}`;
  }
  return `url:${window.location.pathname}`;
}

function isScrollableVisibleElement(el: Element | null): el is HTMLElement {
  if (!el || !(el instanceof HTMLElement) || !el.isConnected) return false;
  if (el.clientHeight <= 0 || el.clientWidth <= 0) return false;
  if (el.scrollHeight <= el.clientHeight + 4) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  return /(auto|scroll|overlay)/.test(style.overflowY);
}

/**
 * 三级优先级定位滚动容器：
 * 1. #tour-main-content（logamee 课程正文主容器）
 * 2. .content-scrollbar
 * 3. 页面内可视面积最大的可滚动容器（自动过滤 h-0 等隐藏元素）
 */
export function findScrollContainer(cached?: HTMLElement | null): HTMLElement | null {
  if (cached && isScrollableVisibleElement(cached)) {
    return cached;
  }

  const mainContent = document.getElementById('tour-main-content');
  if (isScrollableVisibleElement(mainContent)) {
    return mainContent;
  }

  const scrollbarEl = document.querySelector('.content-scrollbar');
  if (isScrollableVisibleElement(scrollbarEl)) {
    return scrollbarEl;
  }

  let best: HTMLElement | null = null;
  let bestArea = 0;
  const all = document.querySelectorAll('div, main, section, article');
  for (let i = 0; i < all.length; i++) {
    const el = all[i];
    if (isScrollableVisibleElement(el)) {
      const area = el.clientWidth * el.clientHeight;
      if (area > bestArea) {
        bestArea = area;
        best = el;
      }
    }
  }
  if (best) return best;

  const root = document.scrollingElement as HTMLElement | null;
  if (root && root.scrollHeight > root.clientHeight + 4) {
    return root;
  }
  return mainContent ?? null;
}

export function extractPageTitle(): string {
  const container = document.getElementById('tour-main-content') ?? document;
  const heading = container.querySelector('.typora-content h1, h1, h2');
  const headingText = heading?.textContent?.trim();
  if (headingText && headingText.length >= 2 && headingText.length <= 120) {
    return headingText;
  }
  const docTitle = document.title?.trim();
  if (docTitle) {
    return docTitle.replace(/\s*[-|–—]\s*logamee.*$/i, '').trim() || docTitle;
  }
  const route = parseCourseRoute();
  if (route.isCoursePage) {
    return `课程 ${route.courseId} · 章节 ${route.lessonId}`;
  }
  return window.location.pathname;
}

export function computeScrollProgress(el: HTMLElement | null): number {
  if (!el) return 0;
  const maxScroll = el.scrollHeight - el.clientHeight;
  if (maxScroll <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
}
