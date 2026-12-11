import type { Metadata, Viewport } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import { themeInitScript } from "@/data/theme";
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
      <body className="bg-neutral-100 antialiased transition-colors dark:bg-neutral-900">
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
