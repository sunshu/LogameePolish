import React, { useCallback, useEffect, useState } from 'react';
import { Settings } from 'lucide-react';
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
} from '../../shared/types';
import { AutoScrollTab } from './components/AutoScrollTab';
import { ReadLaterTab } from './components/ReadLaterTab';
import { SettingsTab } from './components/SettingsTab';

type TabKey = 'read-later' | 'auto-scroll' | 'settings';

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

  const handleUpdateSettings = async (patch: PolishSettingsPatch) => {
    const next = await saveSettings(patch);
    setSettings(next);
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
    <div className="flex min-h-[440px] flex-col bg-white p-3">
      {/* 顶部导航栏（参考 V2EX Polish 卡片风格） */}
      <header className="flex items-center justify-between rounded-xl bg-slate-100/90 p-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('read-later')}
            className={[
              'rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer',
              activeTab === 'read-later'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900',
            ].join(' ')}
          >
            稍后阅读
            {readLaterList.length > 0 && (
              <span
                className={[
                  'ml-1.5 rounded-full px-1.5 py-0.2 text-[10px]',
                  activeTab === 'read-later'
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200 text-slate-600',
                ].join(' ')}
              >
                {readLaterList.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('auto-scroll')}
            className={[
              'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer',
              activeTab === 'auto-scroll'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900',
            ].join(' ')}
          >
            自动滚动
            {pageInfo?.isScrolling && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </button>
        </div>

        <button
          type="button"
          title="设置"
          onClick={() => setActiveTab('settings')}
          className={[
            'rounded-lg p-1.5 transition cursor-pointer',
            activeTab === 'settings'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'text-slate-500 hover:bg-slate-200/70 hover:text-slate-900',
          ].join(' ')}
        >
          <Settings className="h-4 w-4" />
        </button>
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

        {activeTab === 'settings' && (
          <SettingsTab settings={settings} onUpdateSettings={handleUpdateSettings} />
        )}
      </main>

      {/* 底部极简标识 */}
      <footer className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-400">
        <span>Logamee Polish v0.1.0</span>
        <span>{pageInfo?.isLogamee ? '已连接 logamee.com' : '未在目标站点'}</span>
      </footer>
    </div>
  );
}
