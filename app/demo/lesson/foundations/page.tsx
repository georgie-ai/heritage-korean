'use client';

import { useLang } from '../../context/LanguageContext';
import { LESSONS } from '../../content/lessons';
import LessonPlayer from '../../components/LessonPlayer';

export default function FoundationsLessonPage() {
  const { lang } = useLang();
  const lesson = LESSONS.foundations;

  return (
    <div className="flex flex-col items-center px-5 pt-8 pb-16 max-w-lg mx-auto w-full gap-5">
      {/* Lesson header */}
      <div className="w-full">
        <span className="inline-block rounded-lg bg-[#C9973A]/10 text-[#C9973A] text-xs font-semibold px-2 py-1 mb-3">
          {lang === 'ko' ? '모듈 1' : 'Module 1'}
        </span>
        <h1 className="text-xl font-bold text-[#1a2b4b] mb-1 font-[var(--font-noto-kr)]">
          {lang === 'ko' ? lesson.titleKo : lesson.titleEn}
        </h1>
        <p className="text-sm text-stone-500 font-[var(--font-noto-kr)]">
          {lang === 'ko' ? lesson.descriptionKo : lesson.descriptionEn}
        </p>
      </div>

      <LessonPlayer lesson={lesson} />
    </div>
  );
}
