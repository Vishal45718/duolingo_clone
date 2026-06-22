import type { Unit } from '@/types/learning';

export const units: Unit[] = [
  // ── Spanish ────────────────────────────────────────────────────────────────
  {
    id: 'es-unit-1',
    languageId: 'es',
    order: 1,
    title: 'Greetings & Basics',
    description: 'Say hello, introduce yourself, and learn common everyday words.',
    color: '#58CC02',
    icon: '👋',
    lessonIds: ['es-u1-l1', 'es-u1-l2', 'es-u1-l3'],
  },
  {
    id: 'es-unit-2',
    languageId: 'es',
    order: 2,
    title: 'Family & People',
    description: 'Talk about your family and describe people around you.',
    color: '#FF9600',
    icon: '👨‍👩‍👧',
    lessonIds: ['es-u2-l1', 'es-u2-l2'],
  },
  {
    id: 'es-unit-3',
    languageId: 'es',
    order: 3,
    title: 'Food & Drinks',
    description: 'Order food, talk about what you like to eat and drink.',
    color: '#FF4B4B',
    icon: '🍕',
    lessonIds: ['es-u3-l1'],
  },

  // ── French ─────────────────────────────────────────────────────────────────
  {
    id: 'fr-unit-1',
    languageId: 'fr',
    order: 1,
    title: 'Greetings & Basics',
    description: 'Say hello and learn your first French words.',
    color: '#1CB0F6',
    icon: '🥐',
    lessonIds: ['fr-u1-l1', 'fr-u1-l2'],
  },
  {
    id: 'fr-unit-2',
    languageId: 'fr',
    order: 2,
    title: 'Numbers & Colors',
    description: 'Count to ten and name common colors in French.',
    color: '#A560E8',
    icon: '🔢',
    lessonIds: ['fr-u2-l1'],
  },
  {
    id: 'fr-unit-3',
    languageId: 'fr',
    order: 3,
    title: 'Travel & Places',
    description: 'Find your way around and ask for directions.',
    color: '#FF9600',
    icon: '🗺️',
    lessonIds: ['fr-u3-l1'],
  },

  // ── Japanese ───────────────────────────────────────────────────────────────
  {
    id: 'ja-unit-1',
    languageId: 'ja',
    order: 1,
    title: 'Greetings & Introductions',
    description: 'Learn how to say hello and introduce yourself in Japanese.',
    color: '#FF4B4B',
    icon: '🎌',
    lessonIds: ['ja-u1-l1', 'ja-u1-l2'],
  },
  {
    id: 'ja-unit-2',
    languageId: 'ja',
    order: 2,
    title: 'Numbers & Time',
    description: 'Count in Japanese and tell the time.',
    color: '#1CB0F6',
    icon: '🕐',
    lessonIds: ['ja-u2-l1'],
  },

  // ── Hindi ──────────────────────────────────────────────────────────────────
  {
    id: 'hi-unit-1',
    languageId: 'hi',
    order: 1,
    title: 'Basics & Greetings',
    description: 'Learn simple everyday Hindi greetings and self-introduction.',
    color: '#FF9600',
    icon: '🙏',
    lessonIds: ['hi-u1-l1', 'hi-u1-l2'],
  },
  {
    id: 'hi-unit-2',
    languageId: 'hi',
    order: 2,
    title: 'Common Objects',
    description: 'Learn common nouns and basic vocabulary in Hindi.',
    color: '#58CC02',
    icon: '🏡',
    lessonIds: ['hi-u2-l1'],
  },

  // ── German ─────────────────────────────────────────────────────────────────
  {
    id: 'de-unit-1',
    languageId: 'de',
    order: 1,
    title: 'Greetings & Basics',
    description: 'Say hello, goodbye, and introduce yourself in German.',
    color: '#1CB0F6',
    icon: '🥨',
    lessonIds: ['de-u1-l1', 'de-u1-l2'],
  },
  {
    id: 'de-unit-2',
    languageId: 'de',
    order: 2,
    title: 'Family & Home',
    description: 'Talk about your family and home in German.',
    color: '#FF4B4B',
    icon: '🏠',
    lessonIds: ['de-u2-l1'],
  },

  // ── Italian ────────────────────────────────────────────────────────────────
  {
    id: 'it-unit-1',
    languageId: 'it',
    order: 1,
    title: 'Greetings & Introductions',
    description: 'Learn basic Italian greetings and how to introduce yourself.',
    color: '#58CC02',
    icon: '🍕',
    lessonIds: ['it-u1-l1', 'it-u1-l2'],
  },
  {
    id: 'it-unit-2',
    languageId: 'it',
    order: 2,
    title: 'Food & Dining',
    description: 'Learn food vocabulary and how to order at an Italian restaurant.',
    color: '#A560E8',
    icon: '🍝',
    lessonIds: ['it-u2-l1'],
  },

  // ── Portuguese ─────────────────────────────────────────────────────────────
  {
    id: 'pt-unit-1',
    languageId: 'pt',
    order: 1,
    title: 'Basics & Greetings',
    description: 'Say hello, thank you, and introduce yourself in Portuguese.',
    color: '#FF9600',
    icon: '🇧🇷',
    lessonIds: ['pt-u1-l1', 'pt-u1-l2'],
  },
  {
    id: 'pt-unit-2',
    languageId: 'pt',
    order: 2,
    title: 'Everyday Vocabulary',
    description: 'Learn useful everyday words and numbers.',
    color: '#1CB0F6',
    icon: '🔢',
    lessonIds: ['pt-u2-l1'],
  },

  // ── English ────────────────────────────────────────────────────────────────
  {
    id: 'en-unit-1',
    languageId: 'en',
    order: 1,
    title: 'Basics & Greetings',
    description: 'Learn standard English greetings and basic self-introductions.',
    color: '#A560E8',
    icon: '🇬🇧',
    lessonIds: ['en-u1-l1', 'en-u1-l2'],
  },
  {
    id: 'en-unit-2',
    languageId: 'en',
    order: 2,
    title: 'Common Objects',
    description: 'Learn common nouns and descriptive adjectives.',
    color: '#58CC02',
    icon: '🎒',
    lessonIds: ['en-u2-l1'],
  },
];

/**
 * Helper: get all units for a given language, sorted by order.
 */
export function getUnitsByLanguage(languageId: string): Unit[] {
  return units
    .filter((u) => u.languageId === languageId)
    .sort((a, b) => a.order - b.order);
}

/**
 * Helper: find a unit by its id.
 */
export function getUnitById(id: string): Unit | undefined {
  return units.find((u) => u.id === id);
}
