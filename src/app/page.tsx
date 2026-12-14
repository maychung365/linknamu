import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center gap-12 px-7 pb-10 pt-20 sm:px-8 sm:pt-24">
      <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
      <LinkList links={profile.links} />
      <footer className="mt-auto pt-10 text-xs tracking-wide text-stone-400 dark:text-stone-500">🌳 링크나무</footer>
    </main>
  );
}
