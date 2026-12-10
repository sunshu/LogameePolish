import React, { useState } from 'react';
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
  const [hovered, setHovered] = useState(false);

  const btnBase: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 9999,
    border: 'none',
    outline: 'none',
    padding: 0,
    cursor: 'pointer',
    transition: 'background-color 0.16s ease, color 0.16s ease, transform 0.12s ease',
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 2147483640,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 10,
        pointerEvents: 'none',
        userSelect: 'none',
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Microsoft YaHei', sans-serif",
      }}
    >
      {/* Toast 提示 */}
      {toast && (
        <div
          style={{
            pointerEvents: 'auto',
            borderRadius: 10,
            padding: '6px 12px',
            fontSize: 12,
            fontWeight: 500,
            lineHeight: 1.4,
            color: isDark ? '#f1f5f9' : '#ffffff',
            backgroundColor: isDark ? 'rgba(30, 41, 59, 0.96)' : 'rgba(15, 23, 42, 0.92)',
            border: isDark
              ? '1px solid rgba(148, 163, 184, 0.2)'
              : '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {toast}
        </div>
      )}

      {/* 右下角悬浮胶囊 */}
      {visible && (
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: 6,
            borderRadius: 9999,
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.94)',
            border: isDark
              ? '1px solid rgba(148, 163, 184, 0.2)'
              : '1px solid rgba(15, 23, 42, 0.1)',
            boxShadow: isScrolling
              ? '0 0 0 2px rgba(56, 189, 248, 0.45), 0 8px 24px rgba(15, 23, 42, 0.18)'
              : '0 8px 24px rgba(15, 23, 42, 0.12)',
            backdropFilter: 'blur(12px)',
            opacity: isScrolling || hovered ? 1 : 0.65,
            transition: 'opacity 0.2s ease, box-shadow 0.2s ease',
          }}
        >
          <button
            type="button"
            onClick={onToggleScroll}
            title={isScrolling ? '暂停自动滚动 (Alt+S)' : '开始自动滚动 (Alt+S)'}
            style={{
              ...btnBase,
              backgroundColor: isScrolling ? '#0ea5e9' : 'transparent',
              color: isScrolling ? '#ffffff' : isDark ? '#e2e8f0' : '#334155',
            }}
          >
            {isScrolling ? (
              <Pause size={15} strokeWidth={2.2} />
            ) : (
              <Play size={15} strokeWidth={2.2} style={{ transform: 'translateX(1px)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={onSaveReadLater}
            title={isSaved ? '更新稍后阅读进度 (Alt+B)' : '加入稍后阅读 (Alt+B)'}
            style={{
              ...btnBase,
              backgroundColor: isSaved ? (isDark ? '#38bdf8' : '#0f172a') : 'transparent',
              color: isSaved ? '#ffffff' : isDark ? '#e2e8f0' : '#334155',
            }}
          >
            {isSaved ? (
              <BookmarkCheck size={15} strokeWidth={2.2} />
            ) : (
              <Bookmark size={15} strokeWidth={2.2} />
            )}
          </button>

          <button
            type="button"
            onClick={onScrollTop}
            title="回到顶部"
            style={{
              ...btnBase,
              backgroundColor: 'transparent',
              color: isDark ? '#e2e8f0' : '#334155',
            }}
          >
            <ArrowUp size={15} strokeWidth={2.2} />
          </button>
        </div>
      )}
    </div>
  );
};
