export type LessonBlock =
  | { type: 'intro'; ko: string; en: string }
  | { type: 'heritage_note'; ko: string; en: string }
  | { type: 'vocab_card'; word: string; romanization: string; meaning_ko: string; meaning_en: string }
  | { type: 'multiple_choice'; question_ko: string; question_en: string; options: { ko: string; en: string }[]; correct: number }
  | { type: 'fill_in'; prompt_ko: string; prompt_en: string; answer: string; hint_ko: string; hint_en: string }
  | { type: 'outro'; ko: string; en: string; cta_ko: string; cta_en: string };

export interface Lesson {
  id: string;
  moduleId: 1 | 2;
  titleKo: string;
  titleEn: string;
  descriptionKo: string;
  descriptionEn: string;
  blocks: LessonBlock[];
}
