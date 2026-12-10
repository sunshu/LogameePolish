import React from 'react';
import type {
  DarkPolishPreset,
  LeftSidebarMode,
  PolishSettings,
  PolishSettingsPatch,
  ThemeMode,
  UnlockContextMenuMode,
} from '../../../shared/types';

interface SettingsTabProps {
  settings: PolishSettings;
  onUpdateSettings: (patch: PolishSettingsPatch) => void;
}

const DARK_POLISH_PRESETS: {
  label: string;
  value: DarkPolishPreset;
  swatch?: string;
}[] = [
  { label: '关闭', value: 'off' },
  { label: '柔和深灰', value: 'soft', swatch: '#1f242c' },
  { label: '暖调炭黑', value: 'warm', swatch: '#24211e' },
  { label: '护眼暗绿', value: 'forest', swatch: '#1a2421' },
];

const THEME_MODES: { label: string; value: ThemeMode }[] = [
  { label: '跟随系统', value: 'system' },
  { label: '浅色', value: 'light' },
  { label: '深色', value: 'dark' },
];

const CONTEXT_MENU_MODES: { label: string; value: UnlockContextMenuMode }[] = [
  { label: '关闭', value: 'off' },
  { label: 'Shift + 右键', value: 'shift' },
  { label: '始终恢复', value: 'always' },
];

export const SettingsTab: React.FC<SettingsTabProps> = ({ settings, onUpdateSettings }) => {
  return (
    <div className="flex max-h-[370px] flex-col gap-3 overflow-y-auto pr-0.5">
      {/* 页面布局美化 */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
            课程页布局美化
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            精简干扰元素，优化大纲栏与正文阅读区排版
          </div>
        </div>

        <label className="flex items-center justify-between gap-2 cursor-pointer">
          <div>
            <div className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
              默认隐藏右侧工具栏
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500">
              鼠标贴近屏幕最右边缘时自动滑出
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.layoutPolish.hideRightDock}
            onChange={(e) =>
              onUpdateSettings({ layoutPolish: { hideRightDock: e.target.checked } })
            }
            className="h-3.5 w-3.5 accent-slate-900 dark:accent-sky-400 cursor-pointer"
          />
        </label>

        <div className="space-y-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
          <div>
            <div className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
              左侧大纲栏
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500">
              「沉浸收起」默认隐藏，鼠标移到屏幕最左边缘自动滑出
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { label: '原版', value: 'off' },
                { label: '美化常驻', value: 'polish' },
                { label: '沉浸收起', value: 'auto-hide' },
              ] as { label: string; value: LeftSidebarMode }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onUpdateSettings({ layoutPolish: { leftSidebarMode: opt.value } })
                }
                className={[
                  'rounded-lg border py-1 text-[11px] font-medium transition cursor-pointer',
                  settings.layoutPolish.leftSidebarMode === opt.value
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-slate-800 cursor-pointer">
          <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
            美化正文阅读卡片（画布分层 + 舒适行距）
          </span>
          <input
            type="checkbox"
            checked={settings.layoutPolish.polishReadingArea}
            onChange={(e) =>
              onUpdateSettings({ layoutPolish: { polishReadingArea: e.target.checked } })
            }
            className="h-3.5 w-3.5 accent-slate-900 dark:accent-sky-400 cursor-pointer"
          />
        </label>

        {settings.layoutPolish.polishReadingArea && (
          <div className="space-y-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>正文卡片宽度</span>
              <span className="font-mono text-slate-700 dark:text-slate-200">
                {settings.layoutPolish.readingMaxWidth}px
              </span>
            </div>
            <input
              type="range"
              min={860}
              max={1480}
              step={20}
              value={settings.layoutPolish.readingMaxWidth}
              onChange={(e) =>
                onUpdateSettings({
                  layoutPolish: { readingMaxWidth: Number(e.target.value) },
                })
              }
              className="w-full accent-slate-900 dark:accent-sky-400 cursor-pointer"
            />
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: '标准 1040', value: 1040 },
                { label: '宽屏 1160', value: 1160 },
                { label: '超宽 1360', value: 1360 },
              ].map((w) => (
                <button
                  key={w.value}
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ layoutPolish: { readingMaxWidth: w.value } })
                  }
                  className={[
                    'rounded-lg border py-1 text-[11px] font-medium transition cursor-pointer',
                    settings.layoutPolish.readingMaxWidth === w.value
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

      {/* 网站黑夜模式护眼优化 */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
            网站黑夜模式护眼优化
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            仅在 logamee.com 开启黑夜模式时生效，柔和背景与文字对比度
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {DARK_POLISH_PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => onUpdateSettings({ darkPolish: { preset: p.value } })}
              className={[
                'flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-medium transition cursor-pointer',
                settings.darkPolish.preset === p.value
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {p.swatch && (
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: p.swatch }}
                />
              )}
              <span>{p.label}</span>
            </button>
          ))}
        </div>

        <label className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 dark:border-slate-800 cursor-pointer">
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            夜间自动压暗文章图片（鼠标悬停恢复原图）
          </span>
          <input
            type="checkbox"
            checked={settings.darkPolish.dimImages}
            onChange={(e) => onUpdateSettings({ darkPolish: { dimImages: e.target.checked } })}
            className="h-3.5 w-3.5 accent-slate-900 dark:accent-sky-400 cursor-pointer"
          />
        </label>
      </div>

      {/* 插件自身外观主题 */}
      <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">插件界面主题</div>
          <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            控制弹窗与页内悬浮条的浅色/黑夜模式
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {THEME_MODES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => onUpdateSettings({ theme: t.value })}
              className={[
                'rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition cursor-pointer',
                settings.theme === t.value
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 恢复右键菜单 */}
      <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
            解除网站禁止右键
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            恢复浏览器原生右键菜单后，可直接右键「添加进稍后阅读」
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {CONTEXT_MENU_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => onUpdateSettings({ unlockContextMenu: m.value })}
              className={[
                'rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition cursor-pointer',
                settings.unlockContextMenu === m.value
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 页内悬浮条开关 */}
      <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 cursor-pointer">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
            显示页内右下角悬浮条
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            在课程页右下角提供滚动、收藏、回顶快捷按钮
          </div>
        </div>
        <input
          type="checkbox"
          checked={settings.showFloatingBar}
          onChange={(e) => onUpdateSettings({ showFloatingBar: e.target.checked })}
          className="h-4 w-4 accent-slate-900 dark:accent-sky-400 cursor-pointer"
        />
      </label>

      {/* 手动干预暂停 */}
      <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900 cursor-pointer">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
            手动操作时自动暂停滚动
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            检测到真实鼠标滚轮、点击或方向键时暂停，避免抢滚动条
          </div>
        </div>
        <input
          type="checkbox"
          checked={settings.autoScroll.pauseOnUserInteract}
          onChange={(e) =>
            onUpdateSettings({
              autoScroll: { pauseOnUserInteract: e.target.checked },
            })
          }
          className="h-4 w-4 accent-slate-900 dark:accent-sky-400 cursor-pointer"
        />
      </label>

      {/* 快捷键说明 */}
      <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
        <div className="font-medium text-slate-700 dark:text-slate-200">页内快捷键</div>
        <div className="flex items-center justify-between text-[11px]">
          <span>开始 / 暂停自动滚动</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Alt + S
          </kbd>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span>加入 / 更新稍后阅读</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Alt + B
          </kbd>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span>切换网站白天 / 黑夜模式</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Alt + T
          </kbd>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span>减慢 / 加快滚动速度</span>
          <div className="flex items-center gap-1">
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Alt + -
            </kbd>
            <span>/</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Alt + =
            </kbd>
          </div>
        </div>
      </div>
    </div>
  );
};
