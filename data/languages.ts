import type { Language } from '@/types/learning';

export const languages: Language[] = [
  {
    id: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: 'https://flagcdn.com/w320/es.png',
    totalUnits: 3,
    learners: '28.4M',
  },
  {
    id: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: 'https://flagcdn.com/w320/fr.png',
    totalUnits: 3,
    learners: '19.4M',
  },
  {
    id: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: 'https://flagcdn.com/w320/jp.png',
    totalUnits: 2,
    learners: '12.7M',
  },
  {
    id: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: 'https://flagcdn.com/w320/hi.png',
    totalUnits: 2,
    learners: '9.3M',
  },
  {
    id: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: 'https://flagcdn.com/w320/de.png',
    totalUnits: 2,
    learners: '8.1M',
  },
  {
    id: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: 'https://flagcdn.com/w320/it.png',
    totalUnits: 2,
    learners: '5.2M',
  },
  {
    id: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: 'https://flagcdn.com/w320/pt.png',
    totalUnits: 2,
    learners: '7.4M',
  },
  {
    id: 'en',
    name: 'English',
    nativeName: 'English',
    flag: 'https://flagcdn.com/w320/gb.png',
    totalUnits: 2,
    learners: '4.1M',
  },
];

/**
 * Helper: find a language by its id.
 * Returns undefined if not found.
 */
export function getLanguageById(id: string): Language | undefined {
  return languages.find((lang) => lang.id === id);
}
