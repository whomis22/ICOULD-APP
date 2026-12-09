import { useState } from 'react';

import { Body, Button, Card, Label, Notice, Screen, Title } from '@/components/ui';
import { useHistory } from '@/lib/history';
import { useProfile } from '@/lib/profile';

type Confirm = null | 'history' | 'everything';

export default function PrivacyScreen() {
  const { entries, clear } = useHistory();
  const { reset } = useProfile();
  const [confirm, setConfirm] = useState<Confirm>(null);
  const [done, setDone] = useState<string | null>(null);

  return (
    <Screen inStack>
      <Title center>Privacy & data</Title>
      <Card>
        <Label>What’s stored</Label>
        <Body>
          Your name, email, preferences and history are saved only on this phone. Nothing is kept on our servers.
        </Body>
      </Card>
      <Card>
        <Label>When you ask something</Label>
        <Body>
          Your message, question or photo is sent securely to our AI provider (Claude, by Anthropic) to create the
          answer. Don’t include passwords, bank details or other things you’d never share.
        </Body>
      </Card>
      {done && <Notice>{done}</Notice>}
      {confirm === 'history' ? (
        <>
          <Notice>{`Delete all ${entries.length} history items, including saved ones? This can’t be undone.`}</Notice>
          <Button
            title="Yes, clear my history"
            onPress={() => {
              clear();
              setConfirm(null);
              setDone('Your history was cleared.');
            }}
          />
          <Button title="Cancel" variant="ghost" onPress={() => setConfirm(null)} />
        </>
      ) : confirm === 'everything' ? (
        <>
          <Notice>Delete your profile, preferences and all history from this phone? This can’t be undone.</Notice>
          <Button
            title="Yes, delete everything"
            onPress={() => {
              clear();
              reset();
            }}
          />
          <Button title="Cancel" variant="ghost" onPress={() => setConfirm(null)} />
        </>
      ) : (
        <>
          <Button title="Clear history" variant="ghost" disabled={entries.length === 0} onPress={() => setConfirm('history')} />
          <Button title="Delete all my data" variant="ghost" onPress={() => setConfirm('everything')} />
        </>
      )}
    </Screen>
  );
}
