"use client";

import { useEffect, useState } from "react";
import { THEME_STORAGE_KEY } from "@/data/theme";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  // 서버 렌더링 시점에는 테마를 알 수 없으므로 마운트 후에 읽어옵니다.
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // 저장소를 쓸 수 없는 환경(사파리 비공개 모드 등)에서는 이번 방문에만 적용됩니다.
    }
    setTheme(next);
  };

  const isDark = theme === "dark";
  const label = isDark ? "밝은 화면으로 전환" : "어두운 화면으로 전환";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/45 text-stone-600 shadow-[0_6px_18px_-10px_rgba(160,90,40,0.35)] backdrop-blur-xl transition duration-300 hover:bg-white/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-300 dark:hover:bg-white/[0.1]"
    >
      {/* 테마를 읽기 전에는 아이콘을 숨겨 잘못된 아이콘이 깜빡이지 않게 합니다. */}
      <span className={theme === null ? "invisible" : ""}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
    </button>
  );
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
