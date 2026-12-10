import React from 'react';
import { BookmarkPlus, ExternalLink, RefreshCw, Trash2 } from 'lucide-react';
import type { PageInfo, ReadLaterItem } from '../../../shared/types';

interface ReadLaterTabProps {
  list: ReadLaterItem[];
  pageInfo: PageInfo | null;
  onSaveCurrent: () => void;
  onOpenItem: (item: ReadLaterItem) => void;
  onRemoveItem: (id: string) => void;
}

function formatTime(ts: number): string {
  const d = new Date(ts);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  return `${mm}-${dd} ${hh}:${min}`;
}

export const ReadLaterTab: React.FC<ReadLaterTabProps> = ({
  list,
  pageInfo,
  onSaveCurrent,
  onOpenItem,
  onRemoveItem,
}) => {
  return (
    <div className="flex flex-col gap-3">
      {/* 当前页面快捷收藏栏 */}
      {pageInfo?.isLogamee && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-100">
              {pageInfo.title}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              {pageInfo.isCoursePage
                ? `课程 #${pageInfo.courseId} · 章节 #${pageInfo.lessonId} · 进度 ${pageInfo.progress}%`
                : `当前进度 ${pageInfo.progress}%`}
            </div>
          </div>
          <button
            type="button"
            onClick={onSaveCurrent}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400 cursor-pointer"
          >
            {pageInfo.isSaved ? (
              <>
                <RefreshCw className="h-3.5 w-3.5" />
                更新进度
              </>
            ) : (
              <>
                <BookmarkPlus className="h-3.5 w-3.5" />
                收藏当前页
              </>
            )}
          </button>
        </div>
      )}

      {/* 列表或空状态 */}
      {list.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
          <div className="text-2xl font-medium tracking-wider text-slate-700 dark:text-slate-200">
            ¯\_(ツ)_/¯
          </div>
          <div className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
            暂未发现阅读列表
          </div>
          <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            收藏感兴趣的课程章节，下次打开自动恢复阅读位置
          </div>
          <div className="mt-5 w-full space-y-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-left text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
            <div>1. 在课程页点击上方「收藏当前页」或右下角悬浮书签</div>
            <div>
              2. 或按快捷键{' '}
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Alt + B
              </kbd>{' '}
              一键加入
            </div>
            <div>
              3. 若开启右键恢复，也可{' '}
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                Shift + 右键
              </kbd>{' '}
              加入
            </div>
          </div>
        </div>
      ) : (
        <div className="flex max-h-[340px] flex-col gap-2 overflow-y-auto pr-0.5">
          {list.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenItem(item)}
              className="group flex items-start justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 transition hover:border-slate-300 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:bg-slate-900 cursor-pointer"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-xs font-medium text-slate-800 group-hover:text-slate-950 dark:text-slate-200 dark:group-hover:text-white">
                    {item.title}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 text-slate-300 opacity-0 transition group-hover:opacity-100 dark:text-slate-500" />
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500">
                  {item.courseId && item.lessonId && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      课程 {item.courseId} · #{item.lessonId}
                    </span>
                  )}
                  <span className="font-medium text-sky-600 dark:text-sky-400">
                    {item.progress}%
                  </span>
                  <span>{formatTime(item.savedAt)}</span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-slate-800 transition-all dark:bg-sky-400"
                    style={{ width: `${Math.max(4, item.progress)}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                title="移除"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveItem(item.id);
                }}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-500 dark:text-slate-500 dark:hover:bg-rose-950/60 dark:hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
