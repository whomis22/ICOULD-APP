import { Body, Card, Label, Screen, Title } from '@/components/ui';

const FAQ = [
  {
    q: 'How do I get reply ideas?',
    a: 'Tap Let’s reply on Home, paste the message you got, pick a tone and tap Generate. You get 5 replies to copy, edit or save.',
  },
  {
    q: 'Can I get help with homework from a photo?',
    a: 'Yes. Tap Help me learn, pick a subject, then Take photo or Upload photo. You get the answer, the steps and a practice question.',
  },
  {
    q: 'How do I make the writing sound more like me?',
    a: 'Go to Profile, then Writing preferences, and pick a style. It’s used for every reply and piece of writing.',
  },
  {
    q: 'Where are my old answers?',
    a: 'In the History tab. Tap Save on anything you want to keep and find it under Saved.',
  },
  {
    q: 'How do I switch to dark mode?',
    a: 'Profile, then Appearance. Dark mode is black and white; light mode is lavender.',
  },
  {
    q: 'Are the answers always right?',
    a: 'I COULD is usually helpful but can make mistakes. Check anything important, especially homework answers.',
  },
];

export default function HelpScreen() {
  return (
    <Screen inStack>
      <Title center>Help & support</Title>
      {FAQ.map((f) => (
        <Card key={f.q}>
          <Label>{f.q}</Label>
          <Body>{f.a}</Body>
        </Card>
      ))}
    </Screen>
  );
}
