import type { AppData } from '../types';

const STORAGE_KEY = 'flashcards-app-data';
const API_URL = '/api/flashcards';

const emptyData: AppData = { sections: [] };

function parseData(raw: string): AppData {
  const parsed = JSON.parse(raw) as AppData;
  if (!parsed || !Array.isArray(parsed.sections)) return emptyData;
  return parsed;
}

function readLocalStorage(): AppData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return parseData(raw);
  } catch {
    return null;
  }
}

function writeLocalStorage(data: AppData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage full or unavailable */
  }
}

export async function loadData(): Promise<AppData> {
  try {
    const res = await fetch(API_URL);
    if (res.ok) {
      const data = parseData(await res.text());
      writeLocalStorage(data);
      return data;
    }
  } catch {
    /* file API unavailable — fall back to localStorage */
  }

  const cached = readLocalStorage();
  if (cached && cached.sections.length > 0) {
    return cached;
  }

  try {
    const res = await fetch('/data/flashcards.json');
    if (res.ok) {
      const data = parseData(await res.text());
      writeLocalStorage(data);
      return data;
    }
  } catch {
    /* bundled data unavailable */
  }

  return cached ?? emptyData;
}

export async function saveData(data: AppData): Promise<void> {
  writeLocalStorage(data);

  try {
    const res = await fetch(API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data, null, 2),
    });
    if (!res.ok) {
      console.warn('Failed to save flashcards to local file');
    }
  } catch {
    console.warn('File save unavailable — data kept in browser storage');
  }
}
