import { useState } from 'react';

import { EntryRow } from '@/components/entry-row';
import { Chips, EmptyState, Screen, Title } from '@/components/ui';
import { useHistory, type HistoryKind } from '@/lib/history';

const FILTERS = ['All', 'Replies', 'Writing', 'Study', 'Ideas', 'Chats'] as const;
type Filter = (typeof FILTERS)[number];
const KIND_FOR: Record<Exclude<Filter, 'All'>, HistoryKind> = {
  Replies: 'reply',
  Writing: 'write',
  Study: 'learn',
  Ideas: 'think',
  Chats: 'ask',
};

/** 18 Saved: results the person hearted, filtered by kind. */
export default function SavedScreen() {
  const { entries } = useHistory();
  const [filter, setFilter] = useState<Filter>('All');
  const saved = entries.filter((e) => e.saved && (filter === 'All' || e.kind === KIND_FOR[filter]));
  return (
    <Screen inStack>
      <Title center>Saved</Title>
      <Chips options={FILTERS} value={filter} onChange={setFilter} />
      {saved.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title={filter === 'All' ? 'Nothing saved yet' : `No saved ${filter.toLowerCase()}`}
          body="Tap Save on any reply, piece of writing or answer to keep it here."
        />
      ) : (
        saved.map((e) => <EntryRow key={e.id} entry={e} />)
      )}
    </Screen>
  );
}
