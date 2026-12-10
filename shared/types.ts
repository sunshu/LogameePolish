export type ReachBottomAction = 'stop' | 'loop' | 'bounce';

export type UnlockContextMenuMode = 'off' | 'shift' | 'always';

export interface AutoScrollSettings {
  /** 前台平滑滚动速度（像素/秒） */
  speed: number;
  /** 后台标签页每次步进滚动像素 */
  backgroundStep: number;
  /** 后台标签页心跳间隔（毫秒） */
  backgroundIntervalMs: number;
  /** 滚动触底后的行为 */
  onReachBottom: ReachBottomAction;
  /** 是否启用后台防休眠与持续滚动 */
  keepAliveInBackground: boolean;
  /** 检测到真实鼠标/滚轮交互时自动暂停 */
  pauseOnUserInteract: boolean;
}

export interface PolishSettings {
  autoScroll: AutoScrollSettings;
  unlockContextMenu: UnlockContextMenuMode;
  showFloatingBar: boolean;
}

export type PolishSettingsPatch = Partial<Omit<PolishSettings, 'autoScroll'>> & {
  autoScroll?: Partial<AutoScrollSettings>;
};

export interface ReadLaterItem {
  /** 课程页为 course-<courseId>-<lessonId>，其他页为 url:<pathname> */
  id: string;
  url: string;
  title: string;
  courseId?: string;
  lessonId?: string;
  scrollTop: number;
  /** 阅读进度 0 ~ 100 */
  progress: number;
  savedAt: number;
}

export interface PageInfo {
  isLogamee: boolean;
  isCoursePage: boolean;
  courseId?: string;
  lessonId?: string;
  url: string;
  title: string;
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  progress: number;
  hasScrollContainer: boolean;
  isScrolling: boolean;
  scrollDirection: 1 | -1;
  isSaved: boolean;
}

export const DEFAULT_SETTINGS: PolishSettings = {
  autoScroll: {
    speed: 80,
    backgroundStep: 260,
    backgroundIntervalMs: 1000,
    onReachBottom: 'stop',
    keepAliveInBackground: true,
    pauseOnUserInteract: true,
  },
  unlockContextMenu: 'shift',
  showFloatingBar: true,
};
