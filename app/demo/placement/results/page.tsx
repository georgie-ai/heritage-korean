'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { useLang } from '../../context/LanguageContext';
import { getHeritageProfile, PLACEMENT_QUESTIONS } from '../../content/placementQuestions';

function ResultsContent() {
  const { lang } = useLang();
  const params = useSearchParams();
  const rawScore = params.get('score');
  const score = rawScore !== null ? Math.min(Math.max(parseInt(rawScore, 10), 0), PLACEMENT_QUESTIONS.length) : 0;

  const profile = getHeritageProfile(score);

  const labels = {
    ko: {
      title: '테스트 결과',
      scoreLabel: (s: number, t: number) => `${t}개 중 ${s}개 정답`,
      yourProfile: '내 수준',
      tryLesson: '무료 수업 체험하기',
      joinWaitlist: '대기자 명단 등록하기',
      retake: '다시 테스트하기',
    },
    en: {
      title: 'Your Results',
      scoreLabel: (s: number, t: number) => `${s} of ${t} correct`,
      yourProfile: 'Your level',
      tryLesson: 'Try a free lesson',
      joinWaitlist: 'Join the waitlist',
      retake: 'Retake the test',
    },
  } as const;

  const c = labels[lang];
  const total = PLACEMENT_QUESTIONS.length;
  const pct = Math.round((score / total) * 100);

  return (
    <div className="flex flex-col items-center px-5 pt-8 pb-16 max-w-lg mx-auto w-full gap-6">
      <div className="w-full text-center">
        <h1 className="text-xl font-bold text-[#1a2b4b] mb-1">{c.title}</h1>
        <p className="text-sm text-stone-500">{c.scoreLabel(score, total)}</p>
      </div>

      {/* Score ring */}
      <div className="flex flex-col items-center gap-2">
        <div className="relative w-28 h-28" aria-hidden="true">
          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 112 112">
            <circle cx="56" cy="56" r="48" fill="none" stroke="#f0ede8" strokeWidth="10" />
            <circle
              cx="56"
              cy="56"
              r="48"
              fill="none"
              stroke="#C9973A"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 48}`}
              strokeDashoffset={`${2 * Math.PI * 48 * (1 - pct / 100)}`}
              className="transition-all duration-700"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-[#1a2b4b]">{score}<span className="text-base font-medium text-stone-400">/{total}</span></span>
          </div>
        </div>
      </div>

      {/* Profile card */}
      <div className="w-full rounded-2xl bg-[#1a2b4b] text-white px-6 py-6">
        <p className="text-xs font-medium text-white/60 mb-2 uppercase tracking-wide">{c.yourProfile}</p>
        <p className="text-xl font-bold mb-2 font-[var(--font-noto-kr)]">
          {lang === 'ko' ? profile.labelKo : profile.labelEn}
        </p>
        <p className="text-sm text-white/80 leading-relaxed font-[var(--font-noto-kr)]">
          {lang === 'ko' ? profile.descriptionKo : profile.descriptionEn}
        </p>
      </div>

      {/* CTAs */}
      <div className="w-full flex flex-col gap-3">
        <Link
          href="/heritage"
          className="block w-full rounded-xl bg-[#C9973A] hover:bg-[#b8862f] text-white font-semibold py-3.5 text-sm text-center transition-colors"
        >
          {c.joinWaitlist}
        </Link>
        <Link
          href="/demo/lesson/foundations"
          className="block w-full rounded-xl border border-[#1a2b4b]/20 text-[#1a2b4b] font-medium py-3.5 text-sm text-center hover:bg-[#1a2b4b]/5 transition-colors"
        >
          {c.tryLesson}
        </Link>
        <Link
          href="/demo/placement"
          className="block w-full text-center text-sm text-stone-400 hover:text-stone-600 py-1 transition-colors"
        >
          {c.retake}
        </Link>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center text-stone-400 text-sm">Loading…</div>}>
      <ResultsContent />
    </Suspense>
  );
}
