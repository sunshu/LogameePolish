import {
  DEFAULT_SETTINGS,
  type PolishSettings,
  type PolishSettingsPatch,
  type ReadLaterItem,
} from './types';

export const STORAGE_KEYS = {
  SETTINGS: 'logamee_polish_settings',
  READ_LATER: 'logamee_polish_read_later',
} as const;

function mergeSettings(raw?: Partial<PolishSettings>): PolishSettings {
  if (!raw) return structuredClone(DEFAULT_SETTINGS);
  return {
    ...DEFAULT_SETTINGS,
    ...raw,
    autoScroll: {
      ...DEFAULT_SETTINGS.autoScroll,
      ...(raw.autoScroll ?? {}),
    },
    darkPolish: {
      ...DEFAULT_SETTINGS.darkPolish,
      ...(raw.darkPolish ?? {}),
    },
    layoutPolish: {
      ...DEFAULT_SETTINGS.layoutPolish,
      ...(raw.layoutPolish ?? {}),
    },
  };
}

export async function getSettings(): Promise<PolishSettings> {
  const res = await chrome.storage.local.get(STORAGE_KEYS.SETTINGS);
  return mergeSettings(res[STORAGE_KEYS.SETTINGS] as Partial<PolishSettings> | undefined);
}

export async function saveSettings(patch: PolishSettingsPatch): Promise<PolishSettings> {
  const current = await getSettings();
  const next: PolishSettings = {
    ...current,
    ...patch,
    autoScroll: {
      ...current.autoScroll,
      ...(patch.autoScroll ?? {}),
    },
    darkPolish: {
      ...current.darkPolish,
      ...(patch.darkPolish ?? {}),
    },
    layoutPolish: {
      ...current.layoutPolish,
      ...(patch.layoutPolish ?? {}),
    },
  };
  await chrome.storage.local.set({ [STORAGE_KEYS.SETTINGS]: next });
  return next;
}

export function onSettingsChange(callback: (settings: PolishSettings) => void): () => void {
  const listener = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ) => {
    if (areaName !== 'local' || !changes[STORAGE_KEYS.SETTINGS]) return;
    callback(mergeSettings(changes[STORAGE_KEYS.SETTINGS].newValue as Partial<PolishSettings>));
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}

export async function getReadLaterList(): Promise<ReadLaterItem[]> {
  const res = await chrome.storage.local.get(STORAGE_KEYS.READ_LATER);
  const list = res[STORAGE_KEYS.READ_LATER];
  return Array.isArray(list) ? (list as ReadLaterItem[]) : [];
}

export async function upsertReadLaterItem(item: ReadLaterItem): Promise<ReadLaterItem[]> {
  const list = await getReadLaterList();
  const filtered = list.filter((x) => x.id !== item.id);
  const next = [item, ...filtered];
  await chrome.storage.local.set({ [STORAGE_KEYS.READ_LATER]: next });
  return next;
}

export async function removeReadLaterItem(id: string): Promise<ReadLaterItem[]> {
  const list = await getReadLaterList();
  const next = list.filter((x) => x.id !== id);
  await chrome.storage.local.set({ [STORAGE_KEYS.READ_LATER]: next });
  return next;
}

export async function clearReadLaterList(): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEYS.READ_LATER]: [] });
}

export function onReadLaterChange(callback: (list: ReadLaterItem[]) => void): () => void {
  const listener = (
    changes: Record<string, chrome.storage.StorageChange>,
    areaName: string,
  ) => {
    if (areaName !== 'local' || !changes[STORAGE_KEYS.READ_LATER]) return;
    const val = changes[STORAGE_KEYS.READ_LATER].newValue;
    callback(Array.isArray(val) ? (val as ReadLaterItem[]) : []);
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}
