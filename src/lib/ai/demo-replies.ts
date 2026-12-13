/**
 * Demo "Let's reply" answers, used when no AI key is set.
 * They are canned, but they follow the chosen tone and react to the kind of message
 * (affection, apology, thanks, plans, an upset or ending message, or anything else),
 * so the demo shows what the real feature does.
 */
import type { ReplyRequest, ReplyResult, Tone } from '../types';

type Kind = 'upset' | 'love' | 'sorry' | 'thanks' | 'plans' | 'other';

const KINDS: { kind: Kind; pattern: RegExp }[] = [
  {
    kind: 'upset',
    pattern:
      /\b(break ?up|it'?s over|we need to talk|not working|done with|leave me alone|don'?t (love|like|want)|i'?m (so )?(mad|angry|upset|hurt|annoyed)|disappointed|move on|lost interest)\b/i,
  },
  {
    kind: 'love',
    pattern: /\b(love (you|u|ya)|luv (you|u)|ily|miss (you|u)|like you|crush on|thinking (of|about) (you|u)|you'?re (cute|beautiful|gorgeous|hot)|babe|baby)\b|❤|♡|😘|🥰|😍/i,
  },
  { kind: 'sorry', pattern: /\b(sorry|apologi[sz]e|my bad|forgive me|i messed up|my fault)\b/i },
  { kind: 'thanks', pattern: /\b(thank|thanks|thx|ty|appreciate|grateful)\b/i },
  {
    kind: 'plans',
    pattern: /\b(free|are you around|wanna|want to|fancy|meet|hang ?out|dinner|drinks|coffee|tonight|tomorrow|this weekend|date|plans?)\b|\?\s*$/i,
  },
];

function kindOf(message: string): Kind {
  return KINDS.find((k) => k.pattern.test(message))?.kind ?? 'other';
}

const READS: Record<Kind, string> = {
  upset: 'They seem upset or unsure about where things stand, and might want to be heard more than argued with.',
  love: 'They seem to be opening up and showing real affection. It might mean a lot to them to hear something warm back.',
  sorry: 'They seem to be apologising and might be hoping things can go back to normal.',
  thanks: 'They seem grateful and want you to know they noticed what you did.',
  plans: 'They seem keen to make a plan and are waiting to hear if you’re in.',
  other: 'They seem to be starting a conversation and are open to hearing from you.',
};

const REPLIES: Record<Kind, Record<Tone, string[]>> = {
  love: {
    Flirty: [
      'Took you long enough to say it 😏 I love you too.',
      'Say that again, I want to hear it in person 😘',
      'Careful, you’re making me blush… I love you more.',
      'Good, because I’m not planning on letting you go 💋',
      'Love you too. Now come here and prove it 😉',
    ],
    Friendly: [
      'Aww, I love you too ♡',
      'That made my whole day. Love you lots!',
      'You’re the best, love you too 🥰',
      'Love you too! So glad I have you.',
      'Hearing that just made me smile. Love you ♡',
    ],
    Confident: [
      'I know 😌 And I love you too.',
      'Love you too. You’re stuck with me now.',
      'Good, because I feel exactly the same.',
      'I love you too, and I’m not going anywhere.',
      'Same here. Always have.',
    ],
    Professional: [
      'Thank you for telling me. I feel the same way.',
      'That means a great deal to me. I love you too.',
      'I really appreciate you saying that. The feeling is mutual.',
      'Thank you. I care about you very much too.',
      'I’m glad you told me. I love you too.',
    ],
    Casual: [
      'love you too 🫶',
      'aw same, love ya',
      'lol you’re cute. love you too',
      'right back at you ♡',
      'love u more tbh',
    ],
    Direct: [
      'I love you too.',
      'Same. I love you.',
      'I feel the same way.',
      'Love you too. Glad you said it.',
      'I love you too, and I mean it.',
    ],
    Funny: [
      'Love you too. Don’t make it weird 😂',
      'I’m legally required to say it back, so: love you too 😌',
      'Are you sure? I snore. Love you too though 😂',
      'Love you too. This is the part where you buy me snacks.',
      'Wow, bold of you. Love you too, nerd.',
    ],
    Mature: [
      'I love you too. Thank you for saying it, it means a lot.',
      'That means so much to me. I feel the same, and I’m grateful for us.',
      'I love you too. I really value what we have.',
      'Thank you for being open with me. I love you too.',
      'I feel the same way, and I don’t take it for granted.',
    ],
  },
  upset: {
    Friendly: [
      'I’m really sorry you feel this way. Can we talk about it?',
      'I hear you, and I care about how you feel. What’s going on?',
      'Thanks for telling me. I want to understand.',
      'That sounds hard. I’m here whenever you want to talk.',
      'I don’t want you to feel like this. Can we sort it out together?',
    ],
    Confident: [
      'I hear you. Let’s talk properly, I know we can sort this out.',
      'I respect how you feel. Let’s have an honest chat.',
      'Okay. I’m ready to talk whenever you are.',
      'I value us too much not to fix this. When can we talk?',
      'Thanks for being honest. Let’s figure out what we both want.',
    ],
    Professional: [
      'Thank you for letting me know. I’d like to understand your concerns.',
      'I appreciate your honesty. Could we find a time to discuss this?',
      'I understand. Let’s talk it through calmly.',
      'Thank you for raising this. I want to address it properly.',
      'I hear you. Please tell me what would help.',
    ],
    Casual: [
      'oh no, what happened?',
      'hey, you okay? wanna talk?',
      'ah okay. i’m here if you wanna chat',
      'fair. let’s talk later?',
      'that sucks, sorry. what’s up?',
    ],
    Direct: [
      'Okay. What do you need from me?',
      'I understand. Let’s talk about it today.',
      'Tell me what happened.',
      'I hear you. What would make this better?',
      'Got it. When can we talk?',
    ],
    Funny: [
      'Okay, deep breath. Do you want to talk or do you want snacks first?',
      'I can tell this is serious because you used full sentences. I’m listening.',
      'Noted. Can I bring an apology pizza to this conversation?',
      'Understood. I’m putting my serious face on. Talk to me.',
      'Should I be scared? Kidding. I’m here, what’s going on?',
    ],
    Mature: [
      'I hear you, and your feelings make sense. Let’s talk when you’re ready.',
      'Thank you for being honest with me. I want to understand, not argue.',
      'I respect how you feel. Take the time you need, and I’m here.',
      'That’s hard to hear, but I’m glad you told me. Can we talk calmly?',
      'I care about you, so I want to listen properly. When suits you?',
    ],
    Flirty: [
      'Hey, I don’t like seeing you upset. Let me make it up to you?',
      'Come here, let’s talk about it properly 💛',
      'I hate it when we’re off. Can I fix this over dinner?',
      'Whatever it is, I’d rather sort it out with you than without you.',
      'You still mean a lot to me. Let’s talk tonight?',
    ],
  },
  sorry: {
    Friendly: [
      'Thank you for saying that. It’s okay ♡',
      'I appreciate it. We’re all good!',
      'Don’t worry about it, really. Thanks for apologising.',
      'Thank you. That means a lot.',
      'All forgiven. Let’s move on 😊',
    ],
    Confident: [
      'Thanks. I appreciate you owning it.',
      'Apology accepted. We’re good.',
      'Thank you. Let’s leave it in the past.',
      'I respect that. All good on my side.',
      'Thanks for saying it. Moving forward.',
    ],
    Professional: [
      'Thank you for your apology. I appreciate it.',
      'Thank you. Let’s put this behind us.',
      'I appreciate you reaching out. No harm done.',
      'Thank you, that’s understood.',
      'Apology accepted. Thanks for addressing it.',
    ],
    Casual: ['no worries 🙂', 'all good!', 'it’s fine honestly', 'we’re good dw', 'np, happens'],
    Direct: ['Apology accepted.', 'Thanks. We’re fine.', 'Okay, thanks for saying it.', 'It’s fine. Let’s move on.', 'Thanks. Just don’t do it again.'],
    Funny: [
      'Apology accepted. Payment in snacks is also accepted 😂',
      'I’ll allow it. This time.',
      'Forgiven. I’ll only bring it up every few years 😌',
      'Accepted, but I’m keeping a screenshot.',
      'Fine, you’re forgiven. Mostly because I like you.',
    ],
    Mature: [
      'Thank you for apologising. I appreciate you taking responsibility.',
      'I accept your apology. Thanks for being honest about it.',
      'That means a lot. Let’s learn from it and move on.',
      'Thank you. I know that wasn’t easy to say.',
      'I appreciate it. I’m not holding onto it.',
    ],
    Flirty: [
      'Hmm, I might forgive you… if you make it up to me 😏',
      'Apology accepted. You’re too cute to stay mad at.',
      'Okay, you’re forgiven. Now come make it up to me 😉',
      'I suppose I can let it go. This time 😘',
      'Fine, but I expect a proper apology in person 💋',
    ],
  },
  thanks: {
    Friendly: ['You’re so welcome! ♡', 'Anytime, happy to help!', 'Of course! Glad it helped 😊', 'No problem at all!', 'Aw, my pleasure!'],
    Confident: ['Anytime. I’ve got you.', 'Of course. That’s what I’m here for.', 'Happy to. Just say the word next time.', 'No problem. Glad I could help.', 'Always.'],
    Professional: [
      'You’re welcome. Happy to help.',
      'My pleasure. Let me know if you need anything else.',
      'Glad I could assist.',
      'You’re very welcome.',
      'No problem at all. Feel free to reach out anytime.',
    ],
    Casual: ['np!', 'anytime 🙌', 'ofc!', 'all good 🙂', 'no worries!'],
    Direct: ['You’re welcome.', 'No problem.', 'Anytime.', 'Glad it helped.', 'Sure thing.'],
    Funny: [
      'You’re welcome. I accept payment in coffee ☕',
      'Anytime. I’ll add it to your tab 😂',
      'I know, I’m amazing. You’re welcome.',
      'No problem. Tell everyone how great I am.',
      'You’re welcome. That’s one favour you owe me.',
    ],
    Mature: [
      'You’re welcome. I’m really glad I could help.',
      'It was my pleasure. Thank you for saying so.',
      'Of course. I’m always happy to be there.',
      'I appreciate you saying that. Anytime.',
      'You’re welcome. It means a lot that it helped.',
    ],
    Flirty: [
      'Anything for you 😉',
      'You can thank me properly later 😏',
      'Always happy to help someone this cute.',
      'You’re welcome. I like being your hero 😘',
      'Don’t mention it… but you can buy me a drink 🍷',
    ],
  },
  plans: {
    Friendly: [
      'I’d love to! What time works for you?',
      'Sounds great, count me in 😊',
      'Yes please! Where shall we meet?',
      'That sounds so fun. I’m free [day/time].',
      'I’m in! Can’t wait.',
    ],
    Confident: [
      'I’m in. Let’s do [day] at [time].',
      'Sounds good. I’ll pick the place.',
      'Yes. I’ll see you there.',
      'Definitely. [Time] works for me.',
      'Let’s do it. Send me the details.',
    ],
    Professional: [
      'That works for me. Could you confirm the time?',
      'Thank you for the invite. I’m available [day/time].',
      'Sounds good. Please send over the details.',
      'I’d be happy to. What time suits you?',
      'Thanks, I can make that. See you then.',
    ],
    Casual: ['yeah down! what time?', 'sure, sounds good', 'ye i’m free [time]', 'ooh yes, where?', 'i’m in 🙌'],
    Direct: ['Yes. What time?', 'I’m free at [time].', 'Can’t do that, but [day] works.', 'Sure. Where?', 'Yes, see you then.'],
    Funny: [
      'Only if there are snacks. Otherwise also yes 😂',
      'Let me check my very busy schedule… yep, totally free.',
      'I’m in, but I’m not responsible for my dance moves.',
      'Sure, I’ll clear my plans of watching TV in bed.',
      'Yes, but you’re picking the place. I always choose badly 😂',
    ],
    Mature: [
      'That sounds lovely. I’d be glad to. Does [time] work?',
      'Thanks for thinking of me. I’d really like that.',
      'I’d love to. Let me know what suits you best.',
      'That sounds good. I can do [day], if that works for you.',
      'I appreciate the invite. Count me in.',
    ],
    Flirty: [
      'Is this you asking me on a date? 😏 Because yes.',
      'Only if I get to sit next to you 😉',
      'I’m free. Wear something nice 😘',
      'Thought you’d never ask. What time should I be ready?',
      'Yes, and I’m already looking forward to it 💋',
    ],
  },
  other: {
    Friendly: ['Hey! Great to hear from you 😊', 'Aw, that’s lovely. How are you?', 'Haha I love that! What’s new with you?', 'Thanks for messaging! Hope your day’s going well ♡', 'Hey you! Tell me more.'],
    Confident: ['Good to hear from you. What’s up?', 'Love that. Tell me more.', 'Nice. I was just thinking about that.', 'Sounds good to me.', 'I like where this is going.'],
    Professional: ['Thank you for your message. I’ll get back to you shortly.', 'Thanks for reaching out. How can I help?', 'Noted, thank you.', 'Thanks for letting me know.', 'I appreciate the update.'],
    Casual: ['heyy what’s up', 'haha nice', 'oh fr? tell me more', 'lol same', 'ooh okay 👀'],
    Direct: ['Got it.', 'What do you need?', 'Okay, thanks.', 'Sounds good.', 'Tell me more.'],
    Funny: ['Hold on, let me pretend I’m busy… okay, hi 😂', 'This is the highlight of my day and that says a lot about my day.', 'Interesting. Very interesting. I have no idea what to say 😂', 'I was hoping you’d text. Not in a weird way.', 'Plot twist, I was about to message you.'],
    Mature: ['Thanks for reaching out. It’s good to hear from you.', 'I appreciate you telling me that.', 'That’s really interesting. How do you feel about it?', 'Good to hear from you. How have you been?', 'Thanks for sharing that with me.'],
    Flirty: ['Well hello there 😏', 'I was hoping you’d text me 😉', 'You always know how to make me smile.', 'Is it just me or are you extra charming today? 😘', 'Keep talking, I like where this is going 💋'],
  },
};

/** Tone-matched demo replies that react to the kind of message received. */
export function demoReply(req: ReplyRequest): ReplyResult {
  const kind = kindOf(req.message);
  return {
    read: `${READS[kind]} (Demo mode: these are sample ${req.tone.toLowerCase()} replies. Add an AI key for replies written for your exact message.)`,
    replies: REPLIES[kind][req.tone] ?? REPLIES[kind].Friendly,
  };
}
