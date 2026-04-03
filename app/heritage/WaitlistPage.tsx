"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { DIASPORA_COUNTRIES, OTHER_COUNTRIES } from "@/lib/countries";

type Lang = "en" | "ko";

const CONTENT = {
  en: {
    langLabel: "EN",
    altLangLabel: "한국어",
    headline: "Your child understands Korean. But can't read it yet.",
    sub: "Heritage Korean — a Korean literacy app built for children raised between two languages.",
    body: "Most Korean language apps are designed for total beginners. Heritage learners are different — your child already hears Korean at home, feels the culture, and is ready to build the literacy that matches. We built this because our own kids are in the same place.",
    cta: "Join the waitlist",
    trust: "Built by Korean diaspora parents, for Korean diaspora parents.",
    formTitle: "Be first to know when we launch.",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    ageLabel: "Child's age",
    agePlaceholder: "Select age range",
    levelLabel: "Current Korean level",
    levelPlaceholder: "Select level",
    countryLabel: "Country",
    countryPlaceholder: "Select country",
    countryDiasporaGroup: "Common countries",
    countryOtherGroup: "All countries",
    submitText: "Join the waitlist",
    submitting: "Joining...",
    successHeadline: "You're on the list!",
    successBody: "We'll be in touch when Heritage Korean launches. Check your inbox — we'll send a confirmation shortly.",
    errorGeneric: "Something went wrong. Please try again.",
    errorEmail: "Please enter a valid email address.",
    errorDuplicate: "This email is already on the waitlist.",
    required: "Required",
    privacy: "We'll only use your information to contact you about Heritage Korean. We won't share your data with third parties.",
    ageOptions: [
      { value: "4-6", label: "4–6 years" },
      { value: "7-9", label: "7–9 years" },
      { value: "10-12", label: "10–12 years" },
      { value: "13+", label: "13+ years" },
    ],
    levelOptions: [
      { value: "understands_spoken", label: "Understands spoken Korean" },
      { value: "some_reading", label: "Some reading ability" },
      { value: "complete_beginner", label: "Complete beginner" },
    ],
  },
  ko: {
    langLabel: "한국어",
    altLangLabel: "EN",
    headline: "우리 아이, 한국어는 알아듣는데 아직 읽지 못하죠?",
    sub: "헤리티지 코리안 — 두 언어 사이에서 자란 아이들을 위한 한국어 읽기 앱",
    body: "대부분의 한국어 앱은 완전 초보자를 위해 만들어졌습니다. 헤리티지 학습자는 다릅니다 — 집에서 한국어를 들으며 자랐고, 이제 그 이해력에 맞는 읽기 능력을 키울 준비가 된 아이들이에요. 저희도 같은 상황의 아이를 키우고 있어서 이걸 만들었습니다.",
    cta: "대기자 명단 등록하기",
    trust: null,
    formTitle: "출시 소식을 가장 먼저 받아보세요.",
    emailLabel: "이메일 주소",
    emailPlaceholder: "your@email.com",
    ageLabel: "자녀 나이",
    agePlaceholder: "나이 범위 선택",
    levelLabel: "현재 한국어 수준",
    levelPlaceholder: "수준 선택",
    countryLabel: "국가",
    countryPlaceholder: "국가 선택",
    countryDiasporaGroup: "주요 국가",
    countryOtherGroup: "전체 국가",
    submitText: "대기자 명단 등록하기",
    submitting: "등록 중...",
    successHeadline: "등록되었습니다!",
    successBody: "헤리티지 코리안이 출시되면 연락드리겠습니다. 곧 확인 이메일을 보내드릴게요.",
    errorGeneric: "오류가 발생했습니다. 다시 시도해 주세요.",
    errorEmail: "유효한 이메일 주소를 입력해 주세요.",
    errorDuplicate: "이미 대기자 명단에 등록된 이메일입니다.",
    required: "필수",
    privacy: "입력하신 정보는 헤리티지 코리안 관련 연락 목적으로만 사용되며, 제3자에게 공유되지 않습니다.",
    ageOptions: [
      { value: "4-6", label: "4–6세" },
      { value: "7-9", label: "7–9세" },
      { value: "10-12", label: "10–12세" },
      { value: "13+", label: "13세 이상" },
    ],
    levelOptions: [
      { value: "understands_spoken", label: "구어 한국어 이해 가능" },
      { value: "some_reading", label: "읽기 약간 가능" },
      { value: "complete_beginner", label: "완전 초보" },
    ],
  },
} as const;

type FormState = {
  email: string;
  childAge: string;
  koreanLevel: string;
  country: string;
};

type SubmitState = "idle" | "submitting" | "success" | "error";

function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  const lang = navigator.language || "";
  return lang.startsWith("ko") ? "ko" : "en";
}

export default function WaitlistPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [form, setForm] = useState<FormState>({
    email: "",
    childAge: "",
    koreanLevel: "",
    country: "",
  });
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<Partial<FormState>>({});

  // Init lang from localStorage or browser preference — runs once on mount
  useEffect(() => {
    const stored = localStorage.getItem("heritage-lang") as Lang | null;
    if (stored === "en" || stored === "ko") {
      setLang(stored);
    } else {
      setLang(detectBrowserLang());
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === "en" ? "ko" : "en";
      localStorage.setItem("heritage-lang", next);
      return next;
    });
  }, []);

  const c = CONTENT[lang];

  const validate = (): boolean => {
    const errors: Partial<FormState> = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email || !emailRe.test(form.email)) {
      errors.email = c.errorEmail;
    }
    if (!form.childAge) errors.childAge = c.required;
    if (!form.koreanLevel) errors.koreanLevel = c.required;
    if (!form.country) errors.country = c.required;
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          child_age: form.childAge,
          korean_level: form.koreanLevel,
          country: form.country,
          language: lang,
        }),
      });

      const data = await res.json();

      if (res.status === 409) {
        setSubmitState("error");
        setErrorMsg(c.errorDuplicate);
        return;
      }

      if (!res.ok) {
        setSubmitState("error");
        setErrorMsg(data.error ?? c.errorGeneric);
        return;
      }

      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setErrorMsg(c.errorGeneric);
    }
  };

  const handleField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] flex flex-col">
      {/* Language toggle — top right, no other nav */}
      <div className="flex justify-end px-6 py-4">
        <button
          onClick={toggleLang}
          aria-label={`Switch to ${lang === "en" ? "Korean" : "English"}`}
          className="text-sm font-medium text-stone-500 hover:text-stone-800 border border-stone-200 rounded-full px-3 py-1 transition-colors"
        >
          {c.altLangLabel}
        </button>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 py-10">
        <div className="w-full max-w-lg">
          {/* Hero copy */}
          <section className="mb-10">
            <h1
              className={`text-3xl sm:text-4xl font-bold text-stone-900 leading-tight mb-4 ${
                lang === "ko" ? "break-keep" : ""
              }`}
            >
              {c.headline}
            </h1>
            <p className="text-lg text-stone-600 font-medium mb-5">{c.sub}</p>
            <p
              className={`text-base text-stone-500 leading-relaxed ${
                lang === "ko" ? "break-keep" : ""
              }`}
            >
              {c.body}
            </p>

            {c.trust && (
              <p className="mt-5 text-sm text-amber-700 font-medium">
                {c.trust}
              </p>
            )}
          </section>

          {/* Try a free lesson CTA */}
          <div className="mb-8">
            <Link
              href="/demo"
              className="flex items-center justify-between w-full rounded-xl border-2 border-amber-700/30 bg-amber-50 hover:bg-amber-100/60 active:bg-amber-100 px-5 py-4 transition-colors group"
            >
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  {lang === "ko" ? "무료 수업 체험하기" : "Try a free lesson"}
                </p>
                <p className="text-xs text-amber-700 mt-0.5">
                  {lang === "ko"
                    ? "배치 테스트 포함 · 가입 불필요"
                    : "Includes placement test · No sign-up needed"}
                </p>
              </div>
              <span className="text-amber-700 text-lg group-hover:translate-x-1 transition-transform" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          {/* Waitlist form / success state */}
          {submitState === "success" ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center">
              <div className="text-3xl mb-3" aria-hidden="true">🎉</div>
              <h2 className="text-xl font-bold text-stone-900 mb-2">
                {c.successHeadline}
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                {c.successBody}
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-base font-semibold text-stone-700 mb-5">
                {c.formTitle}
              </h2>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-stone-700 mb-1"
                  >
                    {c.emailLabel}
                  </label>
                  <input
                    id="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleField("email", e.target.value)}
                    placeholder={c.emailPlaceholder}
                    aria-describedby={
                      fieldErrors.email ? "email-error" : undefined
                    }
                    aria-invalid={!!fieldErrors.email}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent ${
                      fieldErrors.email
                        ? "border-red-400 bg-red-50"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p
                      id="email-error"
                      className="mt-1 text-xs text-red-600"
                      role="alert"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* Child's age */}
                <div>
                  <label
                    htmlFor="childAge"
                    className="block text-sm font-medium text-stone-700 mb-1"
                  >
                    {c.ageLabel}
                  </label>
                  <select
                    id="childAge"
                    value={form.childAge}
                    onChange={(e) => handleField("childAge", e.target.value)}
                    aria-describedby={
                      fieldErrors.childAge ? "age-error" : undefined
                    }
                    aria-invalid={!!fieldErrors.childAge}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 fill%3D%22none%22 viewBox%3D%220 0 20 20%22%3E%3Cpath stroke%3D%22%236b7280%22 stroke-linecap%3D%22round%22 stroke-linejoin%3D%22round%22 stroke-width%3D%221.5%22 d%3D%22m6 8 4 4 4-4%22%2F%3E%3C%2Fsvg%3E')] bg-[right_0.5rem_center] bg-no-repeat bg-[length:1.25rem] pr-10 ${
                      fieldErrors.childAge
                        ? "border-red-400 bg-red-50"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <option value="" disabled>
                      {c.agePlaceholder}
                    </option>
                    {c.ageOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.childAge && (
                    <p
                      id="age-error"
                      className="mt-1 text-xs text-red-600"
                      role="alert"
                    >
                      {fieldErrors.childAge}
                    </p>
                  )}
                </div>

                {/* Korean level */}
                <div>
                  <label
                    htmlFor="koreanLevel"
                    className="block text-sm font-medium text-stone-700 mb-1"
                  >
                    {c.levelLabel}
                  </label>
                  <select
                    id="koreanLevel"
                    value={form.koreanLevel}
                    onChange={(e) =>
                      handleField("koreanLevel", e.target.value)
                    }
                    aria-describedby={
                      fieldErrors.koreanLevel ? "level-error" : undefined
                    }
                    aria-invalid={!!fieldErrors.koreanLevel}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 fill%3D%22none%22 viewBox%3D%220 0 20 20%22%3E%3Cpath stroke%3D%22%236b7280%22 stroke-linecap%3D%22round%22 stroke-linejoin%3D%22round%22 stroke-width%3D%221.5%22 d%3D%22m6 8 4 4 4-4%22%2F%3E%3C%2Fsvg%3E')] bg-[right_0.5rem_center] bg-no-repeat bg-[length:1.25rem] pr-10 ${
                      fieldErrors.koreanLevel
                        ? "border-red-400 bg-red-50"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <option value="" disabled>
                      {c.levelPlaceholder}
                    </option>
                    {c.levelOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.koreanLevel && (
                    <p
                      id="level-error"
                      className="mt-1 text-xs text-red-600"
                      role="alert"
                    >
                      {fieldErrors.koreanLevel}
                    </p>
                  )}
                </div>

                {/* Country */}
                <div>
                  <label
                    htmlFor="country"
                    className="block text-sm font-medium text-stone-700 mb-1"
                  >
                    {c.countryLabel}
                  </label>
                  <select
                    id="country"
                    value={form.country}
                    onChange={(e) => handleField("country", e.target.value)}
                    aria-describedby={
                      fieldErrors.country ? "country-error" : undefined
                    }
                    aria-invalid={!!fieldErrors.country}
                    className={`w-full rounded-lg border px-4 py-3 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-transparent appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22 fill%3D%22none%22 viewBox%3D%220 0 20 20%22%3E%3Cpath stroke%3D%22%236b7280%22 stroke-linecap%3D%22round%22 stroke-linejoin%3D%22round%22 stroke-width%3D%221.5%22 d%3D%22m6 8 4 4 4-4%22%2F%3E%3C%2Fsvg%3E')] bg-[right_0.5rem_center] bg-no-repeat bg-[length:1.25rem] pr-10 ${
                      fieldErrors.country
                        ? "border-red-400 bg-red-50"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <option value="" disabled>
                      {c.countryPlaceholder}
                    </option>
                    <optgroup label={c.countryDiasporaGroup}>
                      {DIASPORA_COUNTRIES.map((country) => (
                        <option key={country.code} value={country.code}>
                          {lang === "ko" ? country.nameKo : country.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={c.countryOtherGroup}>
                      {OTHER_COUNTRIES.map((country) => (
                        <option key={country.code} value={country.code}>
                          {lang === "ko" ? country.nameKo : country.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {fieldErrors.country && (
                    <p
                      id="country-error"
                      className="mt-1 text-xs text-red-600"
                      role="alert"
                    >
                      {fieldErrors.country}
                    </p>
                  )}
                </div>

                {/* Global error */}
                {submitState === "error" && errorMsg && (
                  <div
                    className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
                    role="alert"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitState === "submitting"}
                  className="w-full rounded-lg bg-amber-800 hover:bg-amber-900 active:bg-amber-950 text-white font-semibold py-3.5 px-6 text-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {submitState === "submitting"
                    ? c.submitting
                    : c.submitText}
                </button>

                <p className="mt-3 text-xs text-stone-400 text-center leading-relaxed">
                  {c.privacy}
                </p>
              </form>
            </div>
          )}
        </div>
      </main>

      {/* Minimal footer — no nav links */}
      <footer className="py-6 px-5 text-center">
        <p className="text-xs text-stone-400">
          © {new Date().getFullYear()} Heritage Korean
        </p>
      </footer>
    </div>
  );
}
