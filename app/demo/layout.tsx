'use client';

import Link from 'next/link';
import { LanguageProvider, useLang } from './context/LanguageContext';

function DemoNav() {
  const { lang, setLang } = useLang();
  return (
    <nav className="flex items-center justify-between px-5 py-4 border-b border-[#e8e4dc] bg-[#FAFAF7]">
      <Link
        href="/demo"
        className="text-[#1a2b4b] font-bold text-base tracking-tight font-[var(--font-noto-kr)]"
        aria-label="Heritage Korean Demo home"
      >
        헤리티지 코리안
        <span className="text-[#C9973A] ml-1 text-xs font-medium font-[var(--font-inter)]">
          demo
        </span>
      </Link>
      <button
        onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
        aria-label={`Switch to ${lang === 'ko' ? 'English' : 'Korean'}`}
        className="text-sm font-medium text-[#1a2b4b] border border-[#1a2b4b]/20 rounded-full px-3 py-1 hover:bg-[#1a2b4b]/5 transition-colors"
      >
        {lang === 'ko' ? 'EN' : '한'}
      </button>
    </nav>
  );
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FAFAF7] flex flex-col">
        <DemoNav />
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="py-5 px-5 text-center border-t border-[#e8e4dc]">
          <p className="text-xs text-stone-400">© {new Date().getFullYear()} Heritage Korean · Demo</p>
        </footer>
      </div>
    </LanguageProvider>
  );
}
