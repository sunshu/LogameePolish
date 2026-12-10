import React from 'react';
import { ArrowUp, Pause, Play, Radio } from 'lucide-react';
import type { AutoScrollSettings, PageInfo, ReachBottomAction } from '../../../shared/types';

interface AutoScrollTabProps {
  pageInfo: PageInfo | null;
  settings: AutoScrollSettings;
  onToggleScroll: () => void;
  onScrollToTop: () => void;
  onUpdateAutoScroll: (patch: Partial<AutoScrollSettings>) => void;
}

const SPEED_PRESETS = [
  { label: '慢速', value: 45 },
  { label: '适中', value: 80 },
  { label: '较快', value: 140 },
  { label: '极速', value: 240 },
];

const BOTTOM_ACTIONS: { label: string; value: ReachBottomAction }[] = [
  { label: '停止', value: 'stop' },
  { label: '回顶循环', value: 'loop' },
  { label: '往返滚动', value: 'bounce' },
];

export const AutoScrollTab: React.FC<AutoScrollTabProps> = ({
  pageInfo,
  settings,
  onToggleScroll,
  onScrollToTop,
  onUpdateAutoScroll,
}) => {
  const canOperate = Boolean(pageInfo?.isLogamee);
  const isScrolling = Boolean(pageInfo?.isScrolling);

  return (
    <div className="flex flex-col gap-3.5">
      {/* 主控制卡片 */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={[
                'h-2.5 w-2.5 rounded-full',
                isScrolling ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300 dark:bg-slate-600',
              ].join(' ')}
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
              {!canOperate
                ? '请在 logamee.com 页面使用'
                : isScrolling
                  ? '正在自动滚动中'
                  : '自动滚动已暂停'}
            </span>
          </div>
          {canOperate && (
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              当前进度 {pageInfo?.progress ?? 0}%
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            disabled={!canOperate}
            onClick={onToggleScroll}
            className={[
              'flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed',
              isScrolling
                ? 'bg-rose-500 text-white hover:bg-rose-600'
                : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-sky-500 dark:hover:bg-sky-400',
            ].join(' ')}
          >
            {isScrolling ? (
              <>
                <Pause className="h-4 w-4" />
                暂停滚动 (Alt+S)
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                开始自动滚动 (Alt+S)
              </>
            )}
          </button>

          <button
            type="button"
            disabled={!canOperate}
            onClick={onScrollToTop}
            title="回到顶部"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 前台滚动速度 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-700 dark:text-slate-200">滚动速度</span>
          <span className="font-mono text-slate-500 dark:text-slate-400">
            {settings.speed} px/秒
          </span>
        </div>
        <input
          type="range"
          min={20}
          max={300}
          step={5}
          value={settings.speed}
          onChange={(e) => onUpdateAutoScroll({ speed: Number(e.target.value) })}
          className="w-full accent-slate-900 dark:accent-sky-400 cursor-pointer"
        />
        <div className="grid grid-cols-4 gap-1.5">
          {SPEED_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => onUpdateAutoScroll({ speed: preset.value })}
              className={[
                'rounded-lg border py-1 text-[11px] font-medium transition cursor-pointer',
                settings.speed === preset.value
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* 触底策略 */}
      <div className="space-y-1.5">
        <div className="text-xs font-medium text-slate-700 dark:text-slate-200">滚动到底部后</div>
        <div className="grid grid-cols-3 gap-1.5">
          {BOTTOM_ACTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onUpdateAutoScroll({ onReachBottom: opt.value })}
              className={[
                'rounded-lg border py-1.5 text-xs font-medium transition cursor-pointer',
                settings.onReachBottom === opt.value
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* 后台持续滚动（防休眠） */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <label className="flex items-center justify-between gap-2 cursor-pointer">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-sky-500" />
            <div>
              <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
                后台标签页持续滚动
              </div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500">
                切到其他标签页时由后台心跳接管并防休眠
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.keepAliveInBackground}
            onChange={(e) => onUpdateAutoScroll({ keepAliveInBackground: e.target.checked })}
            className="h-4 w-4 accent-slate-900 dark:accent-sky-400 cursor-pointer"
          />
        </label>

        {settings.keepAliveInBackground && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <span>后台步长（每秒）</span>
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={80}
                max={600}
                step={20}
                value={settings.backgroundStep}
                onChange={(e) => onUpdateAutoScroll({ backgroundStep: Number(e.target.value) })}
                className="w-28 accent-slate-900 dark:accent-sky-400 cursor-pointer"
              />
              <span className="w-12 text-right font-mono text-slate-700 dark:text-slate-200">
                {settings.backgroundStep}px
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
