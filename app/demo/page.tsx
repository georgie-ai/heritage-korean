'use client';

import Link from 'next/link';
import { useLang } from './context/LanguageContext';

const CONTENT = {
  ko: {
    headline: '헤리티지 한국어 데모',
    sub: '집에서 듣는 말들, 이제 읽어봐요.',
    ctaTest: '배치 테스트 시작하기',
    ctaTestDesc: '10분 · 내 수준에 맞는 과정을 찾아봐요',
    ctaLesson: '무료 수업 체험하기',
    ctaLessonDesc: '기초 · 가족과 일상 단어',
    orLabel: '또는',
    lessonCards: [
      {
        href: '/demo/lesson/foundations',
        badge: '모듈 1',
        title: '기초: 가족과 일상 단어',
        desc: '집에서 매일 듣는 단어들을 읽고 써요.',
      },
      {
        href: '/demo/lesson/honorifics',
        badge: '모듈 2',
        title: '존댓말: 어른께 말하는 법',
        desc: '왜 어른께 다르게 말하는지 배워요.',
      },
    ],
  },
  en: {
    headline: 'Heritage Korean Demo',
    sub: 'The words you hear at home — now let\'s read them.',
    ctaTest: 'Start the placement test',
    ctaTestDesc: '10 minutes · Find your starting point',
    ctaLesson: 'Try a free lesson',
    ctaLessonDesc: 'Foundations · Family & everyday words',
    orLabel: 'or',
    lessonCards: [
      {
        href: '/demo/lesson/foundations',
        badge: 'Module 1',
        title: 'Foundations: Family & Everyday Words',
        desc: 'Read and write the words you hear at home every day.',
      },
      {
        href: '/demo/lesson/honorifics',
        badge: 'Module 2',
        title: 'Honorifics: How to Speak to Elders',
        desc: 'Learn why you already talk differently to elders.',
      },
    ],
  },
} as const;

export default function DemoPage() {
  const { lang } = useLang();
  const c = CONTENT[lang];

  return (
    <div className="flex-1 flex flex-col items-center justify-start px-5 pt-10 pb-16 max-w-lg mx-auto w-full">
      {/* Hero */}
      <section className="w-full mb-10 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a2b4b] mb-3 leading-tight font-[var(--font-noto-kr)]">
          {c.headline}
        </h1>
        <p className="text-base text-stone-500 leading-relaxed">{c.sub}</p>
      </section>

      {/* Primary CTAs */}
      <div className="w-full flex flex-col gap-4 mb-10">
        <Link
          href="/demo/placement"
          className="block w-full rounded-xl bg-[#1a2b4b] hover:bg-[#243a63] active:bg-[#162240] text-white px-6 py-5 transition-colors text-center"
        >
          <span className="block font-semibold text-base">{c.ctaTest}</span>
          <span className="block text-sm text-white/70 mt-1">{c.ctaTestDesc}</span>
        </Link>

        <div className="flex items-center gap-3 text-stone-400 text-xs">
          <div className="flex-1 h-px bg-stone-200" />
          <span>{c.orLabel}</span>
          <div className="flex-1 h-px bg-stone-200" />
        </div>

        <Link
          href="/demo/lesson/foundations"
          className="block w-full rounded-xl border-2 border-[#C9973A] hover:bg-[#C9973A]/5 active:bg-[#C9973A]/10 text-[#1a2b4b] px-6 py-5 transition-colors text-center"
        >
          <span className="block font-semibold text-base">{c.ctaLesson}</span>
          <span className="block text-sm text-stone-500 mt-1">{c.ctaLessonDesc}</span>
        </Link>
      </div>

      {/* Lesson cards */}
      <div className="w-full flex flex-col gap-3">
        {c.lessonCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="flex items-start gap-4 p-4 rounded-xl border border-stone-200 bg-white hover:border-[#C9973A]/50 hover:shadow-sm transition-all"
          >
            <span className="shrink-0 rounded-lg bg-[#C9973A]/10 text-[#C9973A] text-xs font-semibold px-2 py-1 mt-0.5">
              {card.badge}
            </span>
            <div>
              <p className="text-sm font-semibold text-[#1a2b4b] mb-0.5">{card.title}</p>
              <p className="text-xs text-stone-500">{card.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
