"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
};

function recordClick(id: string) {
  const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
  // 링크가 새 탭에서 열리는 동안에도 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
  if (typeof navigator !== "undefined" && navigator.sendBeacon?.(endpoint)) return;
  fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {
    // 기록에 실패해도 링크 이동은 그대로 진행합니다.
  });
}

export default function LinkCard({ id, title, url, emoji }: Props) {
  // mailto: 같은 링크는 빈 새 탭이 열리지 않도록 현재 탭에서 처리합니다.
  const isWebLink = /^https?:\/\//.test(url);
  return (
    <a
      href={url}
      target={isWebLink ? "_blank" : undefined}
      rel={isWebLink ? "noopener noreferrer" : undefined}
      onClick={() => recordClick(id)}
      // 마우스 가운데 버튼으로 새 탭에서 열 때도 집계합니다.
      onAuxClick={(e) => {
        if (e.button === 1) recordClick(id);
      }}
      className="block w-full rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-center font-medium text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 active:translate-y-0 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-50"
    >
      {emoji && (
        <span aria-hidden className="mr-2">
          {emoji}
        </span>
      )}
      {title}
    </a>
  );
}
