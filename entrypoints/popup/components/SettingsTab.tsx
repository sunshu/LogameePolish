import React from 'react';
import type {
  PolishSettings,
  PolishSettingsPatch,
  ThemeMode,
  UnlockContextMenuMode,
} from '../../../shared/types';
import { ToggleSwitch } from './ToggleSwitch';

interface SettingsTabProps {
  settings: PolishSettings;
  onUpdateSettings: (patch: PolishSettingsPatch) => void;
}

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
    <div className="flex max-h-[385px] flex-col gap-2.5 overflow-y-auto pr-1">
      {/* 常用开关 */}
      <div className="space-y-2.5 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
              右下角快捷悬浮条
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500">
              滚动、收藏、回顶快捷胶囊
            </div>
          </div>
          <ToggleSwitch
            checked={settings.showFloatingBar}
            onChange={(checked) => onUpdateSettings({ showFloatingBar: checked })}
          />
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
              手动操作自动暂停滚动
            </div>
            <div className="text-[10px] text-slate-400 dark:text-slate-500">
              检测到真实滚轮/点击时暂停，不抢滚动条
            </div>
          </div>
          <ToggleSwitch
            checked={settings.autoScroll.pauseOnUserInteract}
            onChange={(checked) =>
              onUpdateSettings({ autoScroll: { pauseOnUserInteract: checked } })
            }
          />
        </div>
      </div>

      {/* 恢复右键菜单 */}
      <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-100">
            解除网站禁止右键
          </div>
          <div className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">
            恢复原生右键后可直接右键「添加进稍后阅读」
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {CONTEXT_MENU_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => onUpdateSettings({ unlockContextMenu: m.value })}
              className={[
                'rounded-lg border px-2 py-1.5 text-center text-[11px] font-medium transition cursor-pointer',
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

      {/* 插件界面主题 */}
      <div className="space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs font-medium text-slate-800 dark:text-slate-100">插件弹窗主题</div>
        <div className="grid grid-cols-3 gap-1.5">
          {THEME_MODES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => onUpdateSettings({ theme: t.value })}
              className={[
                'rounded-lg border px-2 py-1.5 text-center text-[11px] font-medium transition cursor-pointer',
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

      {/* 快捷键速查 */}
      <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
        <div className="font-medium text-slate-700 dark:text-slate-200">快捷键速查</div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
          <div className="flex items-center justify-between">
            <span>自动滚动</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Alt + S
            </kbd>
          </div>
          <div className="flex items-center justify-between">
            <span>稍后阅读</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Alt + B
            </kbd>
          </div>
          <div className="flex items-center justify-between">
            <span>白天 / 黑夜</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Alt + T
            </kbd>
          </div>
          <div className="flex items-center justify-between">
            <span>减速 / 加速</span>
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Alt + -/=
            </kbd>
          </div>
        </div>
      </div>
    </div>
  );
};
