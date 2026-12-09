import { EmptyState, Screen } from '@/components/ui';

export default function HistoryScreen() {
  return (
    <Screen title="History" subtitle="Your past conversations and tasks.">
      <EmptyState title="No conversations yet" body="Conversations you have with I COULD will be listed here." />
    </Screen>
  );
}
