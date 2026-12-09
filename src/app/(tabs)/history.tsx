import { EmptyState, Screen, Title } from '@/components/ui';

export default function HistoryScreen() {
  return (
    <Screen>
      <Title center>History</Title>
      <EmptyState icon="time-outline" title="No conversations yet" body="Replies, writing and answers you create will be listed here." />
    </Screen>
  );
}
