import React from 'react';
import type {
  PolishSettings,
  PolishSettingsPatch,
  UnlockContextMenuMode,
} from '../../../shared/types';

interface SettingsTabProps {
  settings: PolishSettings;
  onUpdateSettings: (patch: PolishSettingsPatch) => void;
}

const CONTEXT_MENU_MODES: { label: string; desc: string; value: UnlockContextMenuMode }[] = [
  { label: '关闭', desc: '保持网站原样', value: 'off' },
  { label: 'Shift + 右键', desc: '推荐，不冲突', value: 'shift' },
  { label: '始终恢复', desc: '直接弹出原生右键', value: 'always' },
];

export const SettingsTab: React.FC<SettingsTabProps> = ({ settings, onUpdateSettings }) => {
  return (
    <div className="flex flex-col gap-3">
      {/* 恢复右键菜单 */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-3 space-y-2">
        <div>
          <div className="text-xs font-medium text-slate-800">解除网站禁止右键</div>
          <div className="mt-0.5 text-[11px] text-slate-400">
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
                'rounded-lg border px-2 py-1.5 text-center transition cursor-pointer',
                settings.unlockContextMenu === m.value
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
              ].join(' ')}
            >
              <div className="text-xs font-medium">{m.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 页内悬浮条开关 */}
      <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white p-3 cursor-pointer">
        <div>
          <div className="text-xs font-medium text-slate-800">显示页内右下角悬浮条</div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            在课程页右下角提供滚动、收藏、回顶快捷按钮
          </div>
        </div>
        <input
          type="checkbox"
          checked={settings.showFloatingBar}
          onChange={(e) => onUpdateSettings({ showFloatingBar: e.target.checked })}
          className="h-4 w-4 accent-slate-900 cursor-pointer"
        />
      </label>

      {/* 手动干预暂停 */}
      <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-white p-3 cursor-pointer">
        <div>
          <div className="text-xs font-medium text-slate-800">手动操作时自动暂停滚动</div>
          <div className="mt-0.5 text-[11px] text-slate-400">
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
          className="h-4 w-4 accent-slate-900 cursor-pointer"
        />
      </label>

      {/* 快捷键说明 */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 text-xs text-slate-600 space-y-1.5">
        <div className="font-medium text-slate-700">页内快捷键</div>
        <div className="flex items-center justify-between text-[11px]">
          <span>开始 / 暂停自动滚动</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700">
            Alt + S
          </kbd>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span>加入 / 更新稍后阅读</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-slate-700">
            Alt + B
          </kbd>
        </div>
      </div>
    </div>
  );
};
