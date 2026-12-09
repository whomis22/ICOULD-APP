import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import type { IconName } from '@/components/ui';

/**
 * Everything the person has asked I COULD, kept on the phone (screens 18 Saved and 19 History).
 * Moves to their account when accounts exist.
 */
export type HistoryKind = 'reply' | 'write' | 'think' | 'learn' | 'ask';

export type HistoryEntry = {
  id: string;
  kind: HistoryKind;
  title: string;
  /** The full result as plain text, ready to read again or copy. */
  text: string;
  createdAt: string;
  saved: boolean;
};

export const KIND_META: Record<HistoryKind, { label: string; icon: IconName }> = {
  reply: { label: 'Reply', icon: 'chatbubble-outline' },
  write: { label: 'Writing', icon: 'mail-outline' },
  think: { label: 'Thinking', icon: 'bulb-outline' },
  learn: { label: 'Study', icon: 'school-outline' },
  ask: { label: 'Chat', icon: 'chatbubbles-outline' },
};

const STORAGE_KEY = 'icould.history';
const MAX_ENTRIES = 300;

type HistoryContextValue = {
  entries: HistoryEntry[];
  /** Adds an entry, or replaces the one with the same id (used by the chat as it grows). Returns the id. */
  record: (e: { id?: string; kind: HistoryKind; title: string; text: string }) => string;
  toggleSaved: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const HistoryContext = createContext<HistoryContextValue | null>(null);

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setEntries((current) => mergeLoaded(current, JSON.parse(raw) as HistoryEntry[]));
      })
      .catch(() => {});
  }, []);

  const change = useCallback((fn: (prev: HistoryEntry[]) => HistoryEntry[]) => {
    setEntries((prev) => {
      const next = fn(prev);
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<HistoryContextValue>(
    () => ({
      entries,
      record: ({ id, kind, title, text }) => {
        const entryId = id ?? newId();
        change((prev) => {
          const existing = prev.find((e) => e.id === entryId);
          const entry: HistoryEntry = {
            id: entryId,
            kind,
            title: title.trim().slice(0, 80) || KIND_META[kind].label,
            text,
            createdAt: new Date().toISOString(),
            saved: existing?.saved ?? false,
          };
          const rest = prev.filter((e) => e.id !== entryId);
          // Keep saved items even past the limit; drop the oldest unsaved ones first.
          const all = [entry, ...rest];
          if (all.length <= MAX_ENTRIES) return all;
          const saved = all.filter((e) => e.saved);
          const unsaved = all.filter((e) => !e.saved).slice(0, Math.max(0, MAX_ENTRIES - saved.length));
          return all.filter((e) => e.saved || unsaved.includes(e));
        });
        return entryId;
      },
      toggleSaved: (id) => change((prev) => prev.map((e) => (e.id === id ? { ...e, saved: !e.saved } : e))),
      remove: (id) => change((prev) => prev.filter((e) => e.id !== id)),
      clear: () => change(() => []),
    }),
    [entries, change],
  );

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

/** If something was recorded before storage finished loading, keep both. */
function mergeLoaded(current: HistoryEntry[], stored: HistoryEntry[]) {
  const ids = new Set(current.map((e) => e.id));
  return [...current, ...stored.filter((e) => !ids.has(e.id))];
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error('useHistory must be used inside HistoryProvider');
  return ctx;
}

/** "Today", "Yesterday", "3 days ago" or a date, as in the History mockup. */
export function whenLabel(iso: string) {
  const d = new Date(iso);
  const start = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((start(new Date()) - start(d)) / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return d.toLocaleDateString();
}
