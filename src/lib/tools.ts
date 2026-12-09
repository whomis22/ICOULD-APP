import type { Href } from 'expo-router';

export type ToolCategory = 'Communicate' | 'Learn';

export type Tool = {
  id: string;
  title: string;
  description: string;
  category: ToolCategory;
  href: Href;
};

/**
 * Every tool listed here opens a working screen. New tools are added here as they are built,
 * so Explore never shows a button that does nothing.
 */
export const TOOLS: Tool[] = [
  {
    id: 'message',
    title: 'Message assistant',
    description: 'Understand a message and get three ways to reply.',
    category: 'Communicate',
    href: '/tools/reply',
  },
  {
    id: 'learning',
    title: 'Learning assistant',
    description: 'Snap homework and understand it step by step.',
    category: 'Learn',
    href: '/tools/learn',
  },
];

export const CATEGORIES: ToolCategory[] = ['Communicate', 'Learn'];
