# StartKit

Next.js 15 · Tailwind CSS v4 · shadcn/ui 기반 웹 스타터킷입니다.

## 기술 스택

| 영역 | 사용 기술 |
| --- | --- |
| 프레임워크 | Next.js 15 (App Router, Turbopack), React 19 |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS v4 (`@theme`, OKLCH 색상 토큰) |
| UI 컴포넌트 | shadcn/ui (Radix, Nova 프리셋), lucide-react 아이콘 |
| 테마 | next-themes (라이트 / 다크 / 시스템) |
| 알림 | sonner |
| 코드 품질 | ESLint, Prettier (+ tailwindcss 플러그인) |

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 (Turbopack) |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |
| `npm run typecheck` | TypeScript 타입 검사 |
| `npm run format` | Prettier로 코드 정리 |
| `npm run format:check` | 포맷 검사만 실행 |

## 폴더 구조

```
src/
├─ app/
│  ├─ layout.tsx          # 루트 레이아웃 (폰트, 테마, 헤더/푸터, 토스터)
│  ├─ page.tsx            # 랜딩 페이지
│  ├─ not-found.tsx       # 404 페이지
│  ├─ globals.css         # Tailwind + shadcn 테마 변수
│  └─ examples/           # 컴포넌트 사용 예제 페이지
├─ components/
│  ├─ ui/                 # shadcn/ui 컴포넌트 (CLI가 생성, 직접 수정 가능)
│  ├─ layout/             # 헤더, 푸터, 내비게이션
│  ├─ providers/          # ThemeProvider 등 클라이언트 프로바이더
│  └─ theme-toggle.tsx    # 다크 모드 전환 버튼
├─ config/site.ts         # 사이트 이름, 설명, 메뉴 등 전역 설정
└─ lib/utils.ts           # cn() 유틸
```

## 커스터마이징

- **사이트 정보·메뉴**: `src/config/site.ts`를 수정하면 헤더, 모바일 메뉴, 메타데이터에 반영됩니다.
- **색상·반경**: `src/app/globals.css`의 `:root` / `.dark` 변수를 바꿉니다. [shadcn 테마 페이지](https://ui.shadcn.com/themes)에서 생성한 값을 붙여 넣어도 됩니다.
- **컴포넌트 추가**: `npx shadcn@latest add <이름>` (예: `npx shadcn@latest add table form`)
- **배포 URL**: `.env.local`에 `NEXT_PUBLIC_SITE_URL=https://example.com`을 설정하면 메타데이터 기준 URL로 사용됩니다.

## 참고

- `cn()`은 shadcn이 배포하는 [`cn`](https://www.npmjs.com/package/cn) 패키지를 사용합니다(`clsx` + `tailwind-merge` 대체). shadcn CLI 4.x의 기본 동작입니다.
