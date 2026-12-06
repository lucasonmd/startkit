/**
 * 사이트 전역 설정.
 * 이름, 설명, 내비게이션 링크 등 프로젝트마다 바뀌는 값은 여기서 관리합니다.
 */
export const siteConfig = {
  name: "StartKit",
  description: "Next.js 15, Tailwind CSS v4, shadcn/ui로 구성된 모던 웹 스타터킷",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  mainNav: [
    { title: "홈", href: "/" },
    { title: "예제", href: "/examples" },
  ],
  links: {
    github: "https://github.com",
  },
} as const

export type SiteConfig = typeof siteConfig
