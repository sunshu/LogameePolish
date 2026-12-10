export type ReachBottomAction = 'stop' | 'loop' | 'bounce';

export type UnlockContextMenuMode = 'off' | 'shift' | 'always';

export type ThemeMode = 'system' | 'light' | 'dark';

export type DarkPolishPreset = 'off' | 'soft' | 'warm' | 'forest';

export interface DarkPolishSettings {
  /** 网站夜间护眼配色预设 */
  preset: DarkPolishPreset;
  /** 夜间模式下降低文章内图片亮度（悬停恢复原图） */
  dimImages: boolean;
}

export type LeftSidebarMode = 'off' | 'polish' | 'auto-hide';

export interface LayoutPolishSettings {
  /** 默认隐藏右侧工具栏（鼠标移到最右侧边缘自动滑出） */
  hideRightDock: boolean;
  /** 左侧大纲模式：off 原版 / polish 美化常驻 / auto-hide 沉浸式自动收起 */
  leftSidebarMode: LeftSidebarMode;
  /** 美化中间正文阅读卡片与排版 */
  polishReadingArea: boolean;
  /** 正文阅读卡片最大宽度（像素） */
  readingMaxWidth: number;
}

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
  darkPolish: DarkPolishSettings;
  layoutPolish: LayoutPolishSettings;
  unlockContextMenu: UnlockContextMenuMode;
  showFloatingBar: boolean;
  theme: ThemeMode;
}

export type PolishSettingsPatch = Partial<
  Omit<PolishSettings, 'autoScroll' | 'darkPolish' | 'layoutPolish'>
> & {
  autoScroll?: Partial<AutoScrollSettings>;
  darkPolish?: Partial<DarkPolishSettings>;
  layoutPolish?: Partial<LayoutPolishSettings>;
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
  darkPolish: {
    preset: 'soft',
    dimImages: true,
  },
  layoutPolish: {
    hideRightDock: true,
    leftSidebarMode: 'auto-hide',
    polishReadingArea: true,
    readingMaxWidth: 1160,
  },
  unlockContextMenu: 'shift',
  showFloatingBar: true,
  theme: 'system',
};
