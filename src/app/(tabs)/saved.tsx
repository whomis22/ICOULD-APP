import { EmptyState, Screen } from '@/components/ui';

export default function SavedScreen() {
  return (
    <Screen title="Saved" subtitle="Answers, writing and documents you want to keep.">
      <EmptyState title="Nothing saved yet" body="Answers you save will appear here." />
    </Screen>
  );
}
