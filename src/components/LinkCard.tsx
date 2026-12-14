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
      // 반투명 배경 + 배경 흐림으로 유리 같은 질감을 냅니다. 호버는 살짝 밝아지고 1px 떠오르는 정도로만.
      className="grid w-full grid-cols-[1.75rem_1fr_1.75rem] items-center rounded-3xl border border-white/70 bg-white/45 px-5 py-[18px] text-[15px] font-semibold text-stone-800 shadow-[0_8px_24px_-12px_rgba(160,90,40,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(160,90,40,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      {/* 이모지는 왼쪽에 고정하고, 제목은 카드 정중앙에 오도록 오른쪽에 같은 너비의 빈 칸을 둡니다. */}
      <span aria-hidden className="text-lg leading-none">
        {emoji}
      </span>
      <span className="text-center">{title}</span>
      <span aria-hidden />
    </a>
  );
}
