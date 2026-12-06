import type { Metadata } from "next"

import { ExamplesShowcase } from "./examples-showcase"

export const metadata: Metadata = {
  title: "예제",
  description: "스타터킷에 포함된 shadcn/ui 컴포넌트 사용 예제",
}

export default function ExamplesPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">컴포넌트 예제</h1>
        <p className="text-muted-foreground">
          포함된 shadcn/ui 컴포넌트를 조합한 예시입니다. 새 컴포넌트는{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            npx shadcn@latest add &lt;name&gt;
          </code>
          으로 추가하세요.
        </p>
      </div>
      <ExamplesShowcase />
    </div>
  )
}
