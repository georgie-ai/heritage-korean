'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLang } from '../context/LanguageContext';
import { PLACEMENT_QUESTIONS } from '../content/placementQuestions';

const LABELS = {
  ko: {
    title: '배치 테스트',
    subtitle: '10개 문항으로 내 수준을 알아봐요.',
    next: '다음 →',
    finish: '결과 보기',
    progress: (cur: number, total: number) => `${cur} / ${total}`,
  },
  en: {
    title: 'Placement Test',
    subtitle: 'Answer 10 questions to find your starting level.',
    next: 'Next →',
    finish: 'See results',
    progress: (cur: number, total: number) => `${cur} / ${total}`,
  },
} as const;

export default function PlacementPage() {
  const { lang } = useLang();
  const router = useRouter();
  const c = LABELS[lang];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const question = PLACEMENT_QUESTIONS[questionIndex];
  const answered = selected !== null;
  const isLast = questionIndex === PLACEMENT_QUESTIONS.length - 1;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
  };

  const handleNext = () => {
    const correct = selected === question.correct;
    const nextAnswers = [...answers, correct];

    if (isLast) {
      const score = nextAnswers.filter(Boolean).length;
      router.push(`/demo/placement/results?score=${score}`);
    } else {
      setAnswers(nextAnswers);
      setSelected(null);
      setQuestionIndex((i) => i + 1);
    }
  };

  const progress = ((questionIndex + 1) / PLACEMENT_QUESTIONS.length) * 100;

  return (
    <div className="flex flex-col items-center px-5 pt-8 pb-16 max-w-lg mx-auto w-full gap-6">
      {/* Header */}
      <div className="w-full text-center">
        <h1 className="text-xl font-bold text-[#1a2b4b] mb-1">{c.title}</h1>
        <p className="text-sm text-stone-500">{c.subtitle}</p>
      </div>

      {/* Progress */}
      <div className="w-full flex items-center gap-2" role="progressbar" aria-valuenow={questionIndex + 1} aria-valuemax={PLACEMENT_QUESTIONS.length}>
        <div className="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#C9973A] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-xs text-stone-400 shrink-0 tabular-nums">
          {c.progress(questionIndex + 1, PLACEMENT_QUESTIONS.length)}
        </span>
      </div>

      {/* Question card */}
      <div className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-6">
        <p className="text-xs text-[#C9973A] font-medium mb-3 uppercase tracking-wide">
          {question.dimension}
        </p>
        <p className="text-base font-semibold text-[#1a2b4b] mb-5 font-[var(--font-noto-kr)] leading-relaxed">
          {lang === 'ko' ? question.question_ko : question.question_en}
        </p>

        <div className="flex flex-col gap-2">
          {question.options.map((opt, idx) => {
            let cls =
              'w-full rounded-xl border px-4 py-3 text-sm text-left font-[var(--font-noto-kr)] transition-colors ';
            if (!answered) {
              cls +=
                selected === idx
                  ? 'border-[#1a2b4b] bg-[#1a2b4b]/5 text-[#1a2b4b] font-medium'
                  : 'border-stone-200 hover:border-[#C9973A] hover:bg-[#C9973A]/5 text-stone-700';
            } else if (idx === question.correct) {
              cls += 'border-green-500 bg-green-50 text-green-800 font-medium';
            } else if (idx === selected) {
              cls += 'border-red-400 bg-red-50 text-red-700';
            } else {
              cls += 'border-stone-100 bg-stone-50 text-stone-400';
            }
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={answered}
                aria-pressed={selected === idx}
                className={cls}
              >
                {lang === 'ko' ? opt.ko : opt.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Next / Finish button — appears after selection */}
      {answered && (
        <button
          onClick={handleNext}
          className="w-full rounded-xl bg-[#1a2b4b] text-white py-3.5 text-sm font-semibold hover:bg-[#243a63] active:bg-[#162240] transition-colors"
        >
          {isLast ? c.finish : c.next}
        </button>
      )}
    </div>
  );
}
