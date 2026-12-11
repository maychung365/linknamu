import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          // SVG는 이미지 최적화 대상이 아니므로 원본 그대로 보여줍니다.
          unoptimized={image.endsWith(".svg")}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md dark:ring-neutral-800"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-600 text-4xl font-bold text-white shadow-md ring-4 ring-white dark:ring-neutral-800"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-5 text-2xl font-bold text-neutral-900 dark:text-neutral-50">{name}</h1>
      <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400">{bio}</p>
    </header>
  );
}
