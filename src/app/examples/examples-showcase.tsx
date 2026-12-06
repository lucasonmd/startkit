"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function ExamplesShowcase() {
  return (
    <Tabs defaultValue="form">
      <TabsList>
        <TabsTrigger value="form">폼</TabsTrigger>
        <TabsTrigger value="buttons">버튼</TabsTrigger>
        <TabsTrigger value="overlay">다이얼로그 · 토스트</TabsTrigger>
      </TabsList>

      <TabsContent value="form">
        <SignUpCard />
      </TabsContent>

      <TabsContent value="buttons">
        <Card>
          <CardHeader>
            <CardTitle>버튼 · 배지 · 아바타</CardTitle>
            <CardDescription>variant 속성으로 스타일을 바꿀 수 있습니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
            <Separator />
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>SK</AvatarFallback>
              </Avatar>
              <div className="text-sm">
                <p className="font-medium">StartKit 사용자</p>
                <p className="text-muted-foreground">user@example.com</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="overlay">
        <Card>
          <CardHeader>
            <CardTitle>다이얼로그 · 토스트</CardTitle>
            <CardDescription>오버레이와 알림 컴포넌트입니다.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">다이얼로그 열기</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>정말 진행할까요?</DialogTitle>
                  <DialogDescription>
                    이 작업은 예시입니다. 실제로 아무것도 변경되지 않습니다.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">취소</Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button onClick={() => toast.success("확인했습니다.")}>확인</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button variant="outline" onClick={() => toast("기본 알림입니다.")}>
              기본 토스트
            </Button>
            <Button variant="outline" onClick={() => toast.success("저장되었습니다.")}>
              성공 토스트
            </Button>
            <Button variant="outline" onClick={() => toast.error("문제가 발생했습니다.")}>
              에러 토스트
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

function SignUpCard() {
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // await 이후에는 event.currentTarget이 null이 되므로 미리 참조를 잡아 둡니다.
    const form = event.currentTarget
    const data = new FormData(form)
    setPending(true)
    // 실제 프로젝트에서는 Server Action이나 API 호출로 교체하세요.
    await new Promise((resolve) => setTimeout(resolve, 600))
    setPending(false)
    toast.success(`${data.get("name")}님, 가입을 환영합니다!`)
    form.reset()
  }

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>회원가입</CardTitle>
          <CardDescription>Input · Label · Button 조합 예시입니다.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 py-6">
          <div className="grid gap-2">
            <Label htmlFor="name">이름</Label>
            <Input id="name" name="name" placeholder="홍길동" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? "처리 중..." : "가입하기"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
