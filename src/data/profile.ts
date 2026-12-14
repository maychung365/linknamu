export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 next.config.mjs에 허용된 외부 이미지 URL. 비워두면 이름 첫 글자를 보여줍니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 아래는 보여주기용 더미 값입니다. 진짜 이름·소개·사진·링크로 바꿔 주세요.
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  // 화면에는 112px로 보이므로 고해상도 화면용으로 2배(224px) PNG를 받습니다.
  image: "https://placehold.co/224x224/orange/white/png",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "Blog", url: "https://example.com/" },
  ],
};
