// ─── Language ───────────────────────────────────────────────────────────────

export type Language = {
  id: string;           // e.g. "es", "fr", "ja"
  name: string;         // e.g. "Spanish"
  nativeName: string;   // e.g. "Español"
  flag: string;         // URL or emoji flag e.g. "🇪🇸"
  totalUnits: number;
  learners?: string;    // Display string e.g. "28.4M"
};

// ─── Vocabulary ──────────────────────────────────────────────────────────────

export type VocabularyItem = {
  word: string;         // word in the target language
  translation: string;  // English translation
  pronunciation?: string; // romanized pronunciation hint (useful for Japanese, etc.)
  example?: string;     // example sentence in target language
};

// ─── Phrase ──────────────────────────────────────────────────────────────────

export type Phrase = {
  text: string;         // phrase in target language
  translation: string;  // English translation
  pronunciation?: string;
};

// ─── Activity ────────────────────────────────────────────────────────────────

export type ActivityType =
  | 'translate'       // Translate a sentence from/to English
  | 'multiple_choice' // Pick the correct meaning
  | 'fill_blank'      // Fill in the blank
  | 'match_pairs'     // Match word to translation
  | 'listen_type';    // Listen and type what you hear (future audio)

export type Activity = {
  id: string;
  type: ActivityType;
  prompt: string;       // The question shown to the user
  answer: string;       // Correct answer
  options?: string[];   // Used for multiple_choice & match_pairs
  hint?: string;        // Optional hint
};

// ─── Lesson ──────────────────────────────────────────────────────────────────

export type Lesson = {
  id: string;
  unitId: string;
  order: number;        // Position within the unit (1, 2, 3...)
  title: string;
  description: string;
  xpReward: number;
  goal: string;         // Learning goal for this lesson, shown to user
  vocabulary: VocabularyItem[];
  phrases: Phrase[];
  activities: Activity[];

  // AI teacher prompt used when this lesson is delivered via Vision Agent
  aiTeacherPrompt: string;
};

// ─── Unit ────────────────────────────────────────────────────────────────────

export type Unit = {
  id: string;
  languageId: string;
  order: number;        // Position within the language course (1, 2, 3...)
  title: string;
  description: string;
  color: string;        // Hex color for UI theming
  icon: string;         // emoji icon
  lessonIds: string[];  // Ordered list of lesson ids in this unit
};
