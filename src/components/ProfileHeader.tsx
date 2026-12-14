import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 색의 그림자로 사진이 살짝 떠 보이게 합니다. */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_18px_40px_-12px_rgba(180,100,50,0.45),0_2px_6px_rgba(180,100,50,0.12)] ring-1 ring-white/80 dark:bg-white/10 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] dark:ring-white/10">
        {image ? (
          <Image
            src={image}
            // SVG는 이미지 최적화 대상이 아니므로 원본 그대로 보여줍니다.
            unoptimized={image.endsWith(".svg")}
            alt={`${name} 프로필 사진`}
            width={128}
            height={128}
            priority
            // 세로로 긴 증명사진도 머리가 잘리지 않도록 살짝 위쪽을 기준으로 자릅니다.
            className="h-28 w-28 rounded-full object-cover object-[50%_30%] sm:h-32 sm:w-32"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-orange-300 to-rose-400 text-4xl font-bold text-white sm:h-32 sm:w-32"
          >
            {name.charAt(0)}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">{name}</h1>
      <p className="mt-2 max-w-sm text-balance break-keep text-[15px] leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </header>
  );
}
