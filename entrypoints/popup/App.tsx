import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Monitor, Moon, Settings, Sun } from 'lucide-react';
import type { BackgroundMessage, ContentMessage, ContentResponse } from '../../shared/messaging';
import {
  getReadLaterList,
  getSettings,
  onReadLaterChange,
  onSettingsChange,
  removeReadLaterItem,
  saveSettings,
} from '../../shared/storage';
import {
  DEFAULT_SETTINGS,
  type PageInfo,
  type PolishSettings,
  type PolishSettingsPatch,
  type ReadLaterItem,
  type ThemeMode,
} from '../../shared/types';
import { AppearanceTab } from './components/AppearanceTab';
import { AutoScrollTab } from './components/AutoScrollTab';
import { ReadLaterTab } from './components/ReadLaterTab';
import { SettingsTab } from './components/SettingsTab';

type MainTabKey = 'read-later' | 'auto-scroll' | 'appearance';
type TabKey = MainTabKey | 'settings';

const THEME_CYCLE: ThemeMode[] = ['system', 'light', 'dark'];

const THEME_LABEL: Record<ThemeMode, string> = {
  system: '跟随系统',
  light: '浅色模式',
  dark: '深色模式',
};

async function getActiveTab(): Promise<chrome.tabs.Tab | undefined> {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0];
}

async function sendToActiveTab(message: ContentMessage): Promise<ContentResponse | null> {
  const tab = await getActiveTab();
  if (!tab?.id) return null;
  try {
    return (await chrome.tabs.sendMessage(tab.id, message)) as ContentResponse;
  } catch {
    return null;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('read-later');
  const [settings, setSettings] = useState<PolishSettings>(DEFAULT_SETTINGS);
  const [readLaterList, setReadLaterList] = useState<ReadLaterItem[]>([]);
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null);

  // ViewPager 滑动指示器位置测量
  const tabRefs = useRef<Record<MainTabKey, HTMLButtonElement | null>>({
    'read-later': null,
    'auto-scroll': null,
    appearance: null,
  });
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  useLayoutEffect(() => {
    if (activeTab === 'settings') {
      setIndicator((prev) => ({ ...prev, visible: false }));
      return;
    }
    const el = tabRefs.current[activeTab];
    if (el) {
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      });
    }
  }, [activeTab, readLaterList.length, pageInfo?.isScrolling]);

  const refreshPageInfo = useCallback(async () => {
    const res = await sendToActiveTab({ type: 'GET_PAGE_INFO' });
    if (res?.ok && res.pageInfo) {
      setPageInfo(res.pageInfo);
    } else {
      setPageInfo(null);
    }
  }, []);

  useEffect(() => {
    void getSettings().then(setSettings);
    void getReadLaterList().then(setReadLaterList);
    void refreshPageInfo();

    const unsubSettings = onSettingsChange(setSettings);
    const unsubReadLater = onReadLaterChange(setReadLaterList);
    return () => {
      unsubSettings();
      unsubReadLater();
    };
  }, [refreshPageInfo]);

  // 同步黑夜模式 class 到 <html>
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const isDark =
        settings.theme === 'dark' || (settings.theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };
    applyTheme();
    mq.addEventListener('change', applyTheme);
    return () => mq.removeEventListener('change', applyTheme);
  }, [settings.theme]);

  const handleUpdateSettings = async (patch: PolishSettingsPatch) => {
    const next = await saveSettings(patch);
    setSettings(next);
  };

  const handleCycleTheme = () => {
    const idx = THEME_CYCLE.indexOf(settings.theme);
    const nextTheme = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
    void handleUpdateSettings({ theme: nextTheme });
  };

  const handleToggleScroll = async () => {
    const res = await sendToActiveTab({ type: 'TOGGLE_SCROLL' });
    if (res?.ok && res.pageInfo) {
      setPageInfo(res.pageInfo);
    }
  };

  const handleScrollToTop = async () => {
    await sendToActiveTab({ type: 'SCROLL_TO_TOP' });
    setTimeout(() => void refreshPageInfo(), 350);
  };

  const handleSaveCurrent = async () => {
    const res = await sendToActiveTab({ type: 'SAVE_CURRENT_PAGE' });
    if (res?.ok && res.pageInfo) {
      setPageInfo(res.pageInfo);
    }
  };

  const handleOpenReadLater = (item: ReadLaterItem) => {
    const msg: BackgroundMessage = { type: 'BG_OPEN_READ_LATER', item };
    chrome.runtime.sendMessage(msg).catch(() => {});
    window.close();
  };

  const handleRemoveReadLater = async (id: string) => {
    const next = await removeReadLaterItem(id);
    setReadLaterList(next);
    void refreshPageInfo();
  };

  return (
    <div className="flex min-h-[460px] flex-col bg-white px-3.5 pb-3 pt-2.5 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      {/* 顶部 ViewPager 滑动分段导航栏 + 清晰分割线 */}
      <header className="-mx-3.5 -mt-2.5 flex items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-50/90 px-3 pt-2 pb-0 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="relative flex items-center gap-0.5 pb-1.5">
          {/* 轻盈滑动柔和底块 */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: indicator.width,
              opacity: indicator.visible ? 1 : 0,
            }}
            className="pointer-events-none absolute bottom-1.5 top-0 left-0 rounded-lg bg-white/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/5 transition-all duration-200 ease-out dark:bg-slate-800/85 dark:ring-white/10"
          />

          {/* 底部 ViewPager 滑动指示条 */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${indicator.left + 12}px)`,
              width: Math.max(0, indicator.width - 24),
              opacity: indicator.visible ? 1 : 0,
            }}
            className="pointer-events-none absolute -bottom-[1px] left-0 h-[2.5px] rounded-full bg-slate-900 transition-all duration-200 ease-out dark:bg-sky-400"
          />

          <button
            ref={(el) => {
              tabRefs.current['read-later'] = el;
            }}
            type="button"
            onClick={() => setActiveTab('read-later')}
            className={[
              'relative z-10 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer',
              activeTab === 'read-later'
                ? 'font-semibold text-slate-900 dark:text-white'
                : 'font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
            ].join(' ')}
          >
            <span>稍后阅读</span>
            {readLaterList.length > 0 && (
              <span
                className={[
                  'rounded-full px-1.5 text-[10px] font-medium transition-colors',
                  activeTab === 'read-later'
                    ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-white'
                    : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
                ].join(' ')}
              >
                {readLaterList.length}
              </span>
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current['auto-scroll'] = el;
            }}
            type="button"
            onClick={() => setActiveTab('auto-scroll')}
            className={[
              'relative z-10 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer',
              activeTab === 'auto-scroll'
                ? 'font-semibold text-slate-900 dark:text-white'
                : 'font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
            ].join(' ')}
          >
            <span>自动滚动</span>
            {pageInfo?.isScrolling && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            )}
          </button>

          <button
            ref={(el) => {
              tabRefs.current.appearance = el;
            }}
            type="button"
            onClick={() => setActiveTab('appearance')}
            className={[
              'relative z-10 rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer',
              activeTab === 'appearance'
                ? 'font-semibold text-slate-900 dark:text-white'
                : 'font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
            ].join(' ')}
          >
            外观美化
          </button>
        </div>

        <div className="mb-1.5 flex items-center gap-1 border-l border-slate-200 pl-2 dark:border-slate-800">
          <button
            type="button"
            title={`插件主题：${THEME_LABEL[settings.theme]}（点击切换）`}
            onClick={handleCycleTheme}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            {settings.theme === 'dark' ? (
              <Moon className="h-4 w-4" />
            ) : settings.theme === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Monitor className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            title="设置"
            onClick={() => setActiveTab('settings')}
            className={[
              'rounded-lg p-1.5 transition cursor-pointer',
              activeTab === 'settings'
                ? 'bg-slate-900 text-white shadow-sm dark:bg-sky-500 dark:text-white'
                : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100',
            ].join(' ')}
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* 内容区 */}
      <main className="mt-3 flex-1">
        {activeTab === 'read-later' && (
          <ReadLaterTab
            list={readLaterList}
            pageInfo={pageInfo}
            onSaveCurrent={handleSaveCurrent}
            onOpenItem={handleOpenReadLater}
            onRemoveItem={handleRemoveReadLater}
          />
        )}

        {activeTab === 'auto-scroll' && (
          <AutoScrollTab
            pageInfo={pageInfo}
            settings={settings.autoScroll}
            onToggleScroll={handleToggleScroll}
            onScrollToTop={handleScrollToTop}
            onUpdateAutoScroll={(patch) => handleUpdateSettings({ autoScroll: patch })}
          />
        )}

        {activeTab === 'appearance' && (
          <AppearanceTab settings={settings} onUpdateSettings={handleUpdateSettings} />
        )}

        {activeTab === 'settings' && (
          <SettingsTab settings={settings} onUpdateSettings={handleUpdateSettings} />
        )}
      </main>

      {/* 底部极简标识 */}
      <footer className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-400 dark:border-slate-800/80 dark:text-slate-500">
        <span>Logamee Polish v0.1.0</span>
        <span>{pageInfo?.isLogamee ? '已连接 logamee.com' : '未在目标站点'}</span>
      </footer>
    </div>
  );
}
