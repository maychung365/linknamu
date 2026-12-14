import type { Metadata, Viewport } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import { themeInitScript } from "@/data/theme";
// 한글 웹폰트 Pretendard: 화면에 쓰인 글자 범위의 파일만 내려받는 분할 버전입니다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크나무",
  description: "내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하세요.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // 테마 스크립트가 <html>에 dark 클래스를 붙이므로 서버 HTML과 다를 수 있어 경고를 끕니다.
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans text-stone-800 antialiased dark:text-stone-100">
        {/* 유리 질감의 카드 뒤로 은은하게 비치는 장식용 빛 번짐 */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl dark:bg-orange-500/10" />
          <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-500/10" />
        </div>
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
