import React from 'react';
import { ArrowUp, Bookmark, BookmarkCheck, Pause, Play } from 'lucide-react';

export interface FloatingBarProps {
  visible: boolean;
  isDark: boolean;
  isScrolling: boolean;
  isSaved: boolean;
  toast: string | null;
  onToggleScroll: () => void;
  onSaveReadLater: () => void;
  onScrollTop: () => void;
}

export const FloatingBar: React.FC<FloatingBarProps> = ({
  visible,
  isDark,
  isScrolling,
  isSaved,
  toast,
  onToggleScroll,
  onSaveReadLater,
  onScrollTop,
}) => {
  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="fixed bottom-6 right-6 z-[2147483640] flex flex-col items-end gap-2.5 pointer-events-none select-none">
        {/* Toast 提示 */}
        {toast && (
          <div className="pointer-events-auto rounded-lg border border-white/10 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/95 dark:text-slate-100">
            {toast}
          </div>
        )}

        {/* 右下角悬浮胶囊 */}
        {visible && (
          <div
            className={[
              'pointer-events-auto flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/95 p-1.5 shadow-lg backdrop-blur-md transition-opacity duration-200 dark:border-slate-700/80 dark:bg-slate-900/95',
              isScrolling ? 'opacity-100 ring-2 ring-sky-400/50' : 'opacity-65 hover:opacity-100',
            ].join(' ')}
          >
            <button
              type="button"
              onClick={onToggleScroll}
              title={isScrolling ? '暂停自动滚动 (Alt+S)' : '开始自动滚动 (Alt+S)'}
              className={[
                'flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer',
                isScrolling
                  ? 'bg-sky-500 text-white hover:bg-sky-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {isScrolling ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px]" />
              )}
            </button>

            <button
              type="button"
              onClick={onSaveReadLater}
              title={isSaved ? '更新稍后阅读进度 (Alt+B)' : '加入稍后阅读 (Alt+B)'}
              className={[
                'flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer',
                isSaved
                  ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onScrollTop}
              title="回到顶部"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
