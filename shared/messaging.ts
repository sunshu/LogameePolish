import type { PageInfo, ReadLaterItem } from './types';

export type ContentMessage =
  | { type: 'GET_PAGE_INFO' }
  | { type: 'TOGGLE_SCROLL' }
  | { type: 'SET_SCROLLING'; running: boolean }
  | { type: 'SAVE_CURRENT_PAGE' }
  | { type: 'SCROLL_TO_TOP' }
  | { type: 'SCROLL_TO_POSITION'; scrollTop: number }
  | { type: 'BG_SCROLL_TICK' };

export type BackgroundMessage =
  | {
      type: 'BG_SET_TAB_SCROLLING';
      running: boolean;
      keepAlive: boolean;
      intervalMs: number;
    }
  | {
      type: 'BG_OPEN_READ_LATER';
      item: ReadLaterItem;
    };

export type ContentResponse =
  | { ok: true; pageInfo?: PageInfo; savedItem?: ReadLaterItem }
  | { ok: false; error: string };
