import Link from "next/link"
import {
  ArrowRightIcon,
  BoxesIcon,
  MoonStarIcon,
  PaletteIcon,
  ShieldCheckIcon,
  ZapIcon,
  type LucideIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { siteConfig } from "@/config/site"

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ZapIcon,
    title: "Next.js 15 App Router",
    description: "React 19, 서버 컴포넌트, Turbopack 개발 서버를 기본으로 사용합니다.",
  },
  {
    icon: PaletteIcon,
    title: "Tailwind CSS v4",
    description: "CSS 우선 설정(@theme)과 OKLCH 색상 토큰으로 테마를 관리합니다.",
  },
  {
    icon: BoxesIcon,
    title: "shadcn/ui",
    description:
      "Radix 기반의 접근성 높은 컴포넌트를 코드로 소유하고 수정할 수 있습니다.",
  },
  {
    icon: MoonStarIcon,
    title: "다크 모드",
    description: "next-themes로 라이트/다크/시스템 테마를 깜빡임 없이 전환합니다.",
  },
  {
    icon: ShieldCheckIcon,
    title: "TypeScript + ESLint",
    description: "엄격한 타입 검사와 Next.js 권장 린트 규칙이 설정되어 있습니다.",
  },
  {
    icon: ArrowRightIcon,
    title: "바로 시작",
    description: "레이아웃, 내비게이션, 토스트 등 공통 요소가 이미 연결되어 있습니다.",
  },
]

export default function Home() {
  return (
    <div className="container mx-auto px-4">
      <section className="flex flex-col items-center gap-6 py-20 text-center md:py-28">
        <Badge variant="secondary">Next.js 15 · Tailwind v4 · shadcn/ui</Badge>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          아이디어를 바로 제품으로 만드는 스타터킷
        </h1>
        <p className="max-w-2xl text-lg text-balance text-muted-foreground">
          {siteConfig.description}. 설정은 끝났으니 기능 개발에만 집중하세요.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/examples">
              컴포넌트 예제 보기 <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://ui.shadcn.com/docs" target="_blank" rel="noreferrer">
              shadcn/ui 문서
            </a>
          </Button>
        </div>
      </section>

      <section className="grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
                <Icon className="size-5" />
              </div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  )
}
