import React from 'react';
import type {
  DarkPolishPreset,
  LeftSidebarMode,
  PolishSettings,
  PolishSettingsPatch,
} from '../../../shared/types';
import { ToggleSwitch } from './ToggleSwitch';

interface AppearanceTabProps {
  settings: PolishSettings;
  onUpdateSettings: (patch: PolishSettingsPatch) => void;
}

const DARK_POLISH_PRESETS: {
  label: string;
  value: DarkPolishPreset;
  swatch?: string;
}[] = [
  { label: '原版', value: 'off' },
  { label: '柔和深灰', value: 'soft', swatch: '#1f242c' },
  { label: '暖调炭黑', value: 'warm', swatch: '#24211e' },
  { label: '护眼暗绿', value: 'forest', swatch: '#1a2421' },
];

const LEFT_SIDEBAR_MODES: { label: string; value: LeftSidebarMode }[] = [
  { label: '原版', value: 'off' },
  { label: '悬浮常驻', value: 'polish' },
  { label: '沉浸收起', value: 'auto-hide' },
];

const WIDTH_PRESETS = [
  { label: '标准 1040', value: 1040 },
  { label: '宽屏 1160', value: 1160 },
  { label: '超宽 1360', value: 1360 },
];

export const AppearanceTab: React.FC<AppearanceTabProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const { layoutPolish, darkPolish } = settings;

  return (
    <div className="flex max-h-[385px] flex-col gap-3 overflow-y-auto pr-1">
      {/* 课程页布局美化 */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            课程页布局
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">实时生效</span>
        </div>

        {/* 右侧工具栏 */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
              默认隐藏右侧工具栏
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500">
              鼠标贴近最右边缘自动滑出
            </div>
          </div>
          <ToggleSwitch
            checked={layoutPolish.hideRightDock}
            onChange={(checked) =>
              onUpdateSettings({ layoutPolish: { hideRightDock: checked } })
            }
          />
        </div>

        {/* 左侧大纲栏 */}
        <div className="space-y-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
              左侧大纲样式
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">PDF 书签树</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {LEFT_SIDEBAR_MODES.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onUpdateSettings({ layoutPolish: { leftSidebarMode: opt.value } })
                }
                className={[
                  'rounded-lg border py-1.5 text-[11px] font-medium transition cursor-pointer',
                  layoutPolish.leftSidebarMode === opt.value
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 正文阅读卡片与宽度 */}
        <div className="space-y-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
              正文阅读卡片美化
            </span>
            <ToggleSwitch
              checked={layoutPolish.polishReadingArea}
              onChange={(checked) =>
                onUpdateSettings({ layoutPolish: { polishReadingArea: checked } })
              }
            />
          </div>

          {layoutPolish.polishReadingArea && (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>正文宽度</span>
                <span className="font-mono text-slate-700 dark:text-slate-200">
                  {layoutPolish.readingMaxWidth}px
                </span>
              </div>
              <input
                type="range"
                min={860}
                max={1480}
                step={20}
                value={layoutPolish.readingMaxWidth}
                onChange={(e) =>
                  onUpdateSettings({
                    layoutPolish: { readingMaxWidth: Number(e.target.value) },
                  })
                }
                className="w-full accent-slate-900 dark:accent-sky-400 cursor-pointer"
              />
              <div className="grid grid-cols-3 gap-1.5">
                {WIDTH_PRESETS.map((w) => (
                  <button
                    key={w.value}
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ layoutPolish: { readingMaxWidth: w.value } })
                    }
                    className={[
                      'rounded-lg border py-1 text-[11px] font-medium transition cursor-pointer',
                      layoutPolish.readingMaxWidth === w.value
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
                    ].join(' ')}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 网站黑夜模式护眼优化 */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            黑夜模式护眼配色
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">Alt+T 切昼夜</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {DARK_POLISH_PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => onUpdateSettings({ darkPolish: { preset: p.value } })}
              className={[
                'flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition cursor-pointer',
                darkPolish.preset === p.value
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {p.swatch && (
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/30"
                  style={{ backgroundColor: p.swatch }}
                />
              )}
              <span>{p.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-slate-800">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            夜间自动压暗图片（悬停恢复原图）
          </span>
          <ToggleSwitch
            checked={darkPolish.dimImages}
            onChange={(checked) =>
              onUpdateSettings({ darkPolish: { dimImages: checked } })
            }
          />
        </div>
      </div>
    </div>
  );
};
