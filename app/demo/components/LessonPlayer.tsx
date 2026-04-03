'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '../context/LanguageContext';
import { Lesson, LessonBlock } from '../content/types';

// ── Block renderers ─────────────────────────────────────────────────────────

function IntroBlock({ block }: { block: Extract<LessonBlock, { type: 'intro' }> }) {
  const { lang } = useLang();
  return (
    <div className="w-full rounded-2xl bg-[#1a2b4b] text-white px-6 py-8 text-center">
      <p className="text-lg font-medium leading-relaxed font-[var(--font-noto-kr)]">
        {lang === 'ko' ? block.ko : block.en}
      </p>
    </div>
  );
}

function HeritageNoteBlock({ block }: { block: Extract<LessonBlock, { type: 'heritage_note' }> }) {
  const { lang } = useLang();
  return (
    <div className="w-full rounded-2xl border-l-4 border-[#C9973A] bg-[#C9973A]/8 px-5 py-5 flex gap-3">
      <span className="text-[#C9973A] text-xl shrink-0" aria-hidden="true">💡</span>
      <p className="text-sm text-[#1a2b4b] leading-relaxed font-medium font-[var(--font-noto-kr)]">
        {lang === 'ko' ? block.ko : block.en}
      </p>
    </div>
  );
}

function VocabCardBlock({ block }: { block: Extract<LessonBlock, { type: 'vocab_card' }> }) {
  const { lang } = useLang();
  return (
    <div className="w-full rounded-2xl border border-stone-200 bg-white px-6 py-6 text-center shadow-sm">
      <p className="text-4xl font-bold text-[#1a2b4b] mb-2 font-[var(--font-noto-kr)]">{block.word}</p>
      <p className="text-sm text-[#C9973A] font-medium mb-3">{block.romanization}</p>
      <p className="text-base text-stone-600">
        {lang === 'ko' ? block.meaning_ko : block.meaning_en}
      </p>
    </div>
  );
}

function MultipleChoiceBlock({
  block,
  onComplete,
}: {
  block: Extract<LessonBlock, { type: 'multiple_choice' }>;
  onComplete: () => void;
}) {
  const { lang } = useLang();
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
  };

  return (
    <div className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-6">
      <p className="text-sm font-semibold text-[#1a2b4b] mb-5 font-[var(--font-noto-kr)]">
        {lang === 'ko' ? block.question_ko : block.question_en}
      </p>
      <div className="flex flex-col gap-2 mb-4">
        {block.options.map((opt, idx) => {
          let cls =
            'w-full rounded-xl border px-4 py-3 text-sm text-left font-[var(--font-noto-kr)] transition-colors ';
          if (!answered) {
            cls += 'border-stone-200 hover:border-[#C9973A] hover:bg-[#C9973A]/5 text-stone-700';
          } else if (idx === block.correct) {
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
      {answered && (
        <button
          onClick={onComplete}
          className="w-full rounded-xl bg-[#1a2b4b] text-white py-3 text-sm font-semibold hover:bg-[#243a63] transition-colors"
        >
          {lang === 'ko' ? '다음으로' : 'Next'}
        </button>
      )}
    </div>
  );
}

function FillInBlock({
  block,
  onComplete,
}: {
  block: Extract<LessonBlock, { type: 'fill_in' }>;
  onComplete: () => void;
}) {
  const { lang } = useLang();
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);

  const check = () => {
    const trimmed = value.trim();
    if (trimmed === block.answer) {
      setStatus('correct');
    } else {
      setStatus('wrong');
    }
  };

  return (
    <div className="w-full rounded-2xl border border-stone-200 bg-white px-5 py-6">
      <p className="text-sm font-semibold text-[#1a2b4b] mb-4 font-[var(--font-noto-kr)]">
        {lang === 'ko' ? block.prompt_ko : block.prompt_en}
      </p>
      <input
        type="text"
        value={value}
        onChange={(e) => { setValue(e.target.value); setStatus('idle'); }}
        disabled={status === 'correct'}
        placeholder={lang === 'ko' ? '여기에 쓰세요' : 'Type your answer'}
        className={`w-full rounded-xl border px-4 py-3 text-sm font-[var(--font-noto-kr)] focus:outline-none focus:ring-2 focus:ring-[#C9973A] mb-3 ${
          status === 'correct'
            ? 'border-green-500 bg-green-50 text-green-800'
            : status === 'wrong'
            ? 'border-red-400 bg-red-50 text-red-700'
            : 'border-stone-200 text-stone-800'
        }`}
        aria-label={lang === 'ko' ? block.prompt_ko : block.prompt_en}
      />
      {status === 'idle' && (
        <div className="flex gap-2">
          <button
            onClick={check}
            disabled={!value.trim()}
            className="flex-1 rounded-xl bg-[#1a2b4b] text-white py-3 text-sm font-semibold hover:bg-[#243a63] transition-colors disabled:opacity-40"
          >
            {lang === 'ko' ? '확인' : 'Check'}
          </button>
          <button
            onClick={() => setShowHint(true)}
            className="rounded-xl border border-stone-200 text-stone-500 px-4 py-3 text-sm hover:bg-stone-50 transition-colors"
          >
            {lang === 'ko' ? '힌트' : 'Hint'}
          </button>
        </div>
      )}
      {status === 'wrong' && (
        <div className="space-y-2">
          <p className="text-xs text-red-600" role="alert">
            {lang === 'ko' ? '다시 해봐요!' : 'Try again!'}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => { setValue(''); setStatus('idle'); }}
              className="flex-1 rounded-xl border border-stone-200 text-stone-600 py-3 text-sm hover:bg-stone-50 transition-colors"
            >
              {lang === 'ko' ? '다시 시도' : 'Try again'}
            </button>
            <button
              onClick={() => setShowHint(true)}
              className="rounded-xl border border-[#C9973A] text-[#C9973A] px-4 py-3 text-sm hover:bg-[#C9973A]/5 transition-colors"
            >
              {lang === 'ko' ? '힌트' : 'Hint'}
            </button>
          </div>
        </div>
      )}
      {status === 'correct' && (
        <div className="space-y-3">
          <p className="text-xs text-green-700 font-medium" role="alert">
            {lang === 'ko' ? '정답이에요! 잘했어요 🎉' : 'Correct! Well done 🎉'}
          </p>
          <button
            onClick={onComplete}
            className="w-full rounded-xl bg-[#1a2b4b] text-white py-3 text-sm font-semibold hover:bg-[#243a63] transition-colors"
          >
            {lang === 'ko' ? '다음으로' : 'Next'}
          </button>
        </div>
      )}
      {showHint && status !== 'correct' && (
        <p className="mt-3 text-xs text-[#C9973A] font-medium">
          {lang === 'ko' ? `힌트: ${block.hint_ko}` : `Hint: ${block.hint_en}`}
        </p>
      )}
    </div>
  );
}

function OutroBlock({ block }: { block: Extract<LessonBlock, { type: 'outro' }> }) {
  const { lang } = useLang();
  return (
    <div className="w-full rounded-2xl bg-[#C9973A] text-white px-6 py-8 text-center">
      <p className="text-base font-medium mb-6 leading-relaxed font-[var(--font-noto-kr)]">
        {lang === 'ko' ? block.ko : block.en}
      </p>
      <div className="flex flex-col gap-3">
        <Link
          href="/demo/placement"
          className="block rounded-xl bg-white text-[#1a2b4b] font-semibold py-3 text-sm hover:bg-white/90 transition-colors"
        >
          {lang === 'ko' ? block.cta_ko : block.cta_en}
        </Link>
        <Link
          href="/heritage"
          className="block rounded-xl border border-white/40 text-white font-medium py-3 text-sm hover:bg-white/10 transition-colors"
        >
          {lang === 'ko' ? '대기자 명단 등록하기' : 'Join the waitlist'}
        </Link>
      </div>
    </div>
  );
}

// ── Main player ──────────────────────────────────────────────────────────────

/** Auto-advance blocks: intro, heritage_note, vocab_card — require explicit "Next" */
const AUTO_ADVANCE_TYPES = new Set(['intro', 'heritage_note', 'vocab_card']);

export default function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { lang } = useLang();
  const [blockIndex, setBlockIndex] = useState(0);

  const advance = () => setBlockIndex((i) => Math.min(i + 1, lesson.blocks.length - 1));

  const block = lesson.blocks[blockIndex];
  const isLast = blockIndex === lesson.blocks.length - 1;
  const showNextBtn = AUTO_ADVANCE_TYPES.has(block.type) && !isLast;

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Progress bar */}
      <div className="w-full flex items-center gap-2" role="progressbar" aria-valuenow={blockIndex + 1} aria-valuemax={lesson.blocks.length}>
        <div className="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#C9973A] rounded-full transition-all duration-300"
            style={{ width: `${((blockIndex + 1) / lesson.blocks.length) * 100}%` }}
          />
        </div>
        <span className="text-xs text-stone-400 shrink-0">
          {blockIndex + 1} / {lesson.blocks.length}
        </span>
      </div>

      {/* Block */}
      <div className="w-full">
        {block.type === 'intro' && <IntroBlock block={block} />}
        {block.type === 'heritage_note' && <HeritageNoteBlock block={block} />}
        {block.type === 'vocab_card' && <VocabCardBlock block={block} />}
        {block.type === 'multiple_choice' && (
          <MultipleChoiceBlock block={block} onComplete={advance} />
        )}
        {block.type === 'fill_in' && (
          <FillInBlock block={block} onComplete={advance} />
        )}
        {block.type === 'outro' && <OutroBlock block={block} />}
      </div>

      {/* Next button for auto-advance blocks */}
      {showNextBtn && (
        <button
          onClick={advance}
          className="w-full rounded-xl bg-[#1a2b4b] text-white py-3.5 text-sm font-semibold hover:bg-[#243a63] active:bg-[#162240] transition-colors"
        >
          {lang === 'ko' ? '다음으로 →' : 'Next →'}
        </button>
      )}
    </div>
  );
}
