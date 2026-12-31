import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildLoginUrl } from "@/lib/auth";

type LoginPageProps = {
  /** 백엔드 콜백이 돌려준 로그인 실패 코드 */
  error: string | null;
  onHome: () => void;
};

const PRIMARY_BUTTON_CLASS = "w-full bg-[#186a5b] font-semibold text-white hover:bg-[#13574b]";

function loginErrorMessage(code: string): string {
  if (code === "not_member") {
    return "멤버십에 등록되지 않은 Google 계정입니다.";
  }
  if (code === "member_lookup_unavailable") {
    return "지금은 멤버십 계정을 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.";
  }
  return "로그인하지 못했습니다. 다시 시도해 주세요.";
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-xs text-muted-foreground">
      <span className="h-px flex-1 bg-muted-foreground" aria-hidden="true" />
      {label}
      <span className="h-px flex-1 bg-muted-foreground" aria-hidden="true" />
    </div>
  );
}

export default function LoginPage({ error, onHome }: LoginPageProps) {
  return (
    <main className="grid min-h-dvh place-items-center bg-muted p-4 text-foreground">
      <section
        aria-labelledby="login-title"
        className="flex w-full max-w-96 flex-col gap-4 rounded-2xl border bg-background p-7 shadow-sm"
      >
        <h1 id="login-title" className="text-2xl font-bold">
          멤버십 로그인
        </h1>

        {error && (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {loginErrorMessage(error)}
          </p>
        )}

        <Button size="lg" className={PRIMARY_BUTTON_CLASS} onClick={() => window.location.assign(buildLoginUrl())}>
          멤버십
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          멤버십 승인을 받은 Google 계정으로 로그인합니다.
        </p>

        <Divider label="이메일 로그인 (준비 중)" />
        <fieldset disabled className="flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-medium">
            이메일
            <Input type="email" placeholder="멤버십 이메일" className="h-9" />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium">
            비밀번호
            <Input type="password" placeholder="비밀번호를 입력하세요" className="h-9" />
          </label>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" className="size-4" />
            이메일 저장
          </label>
          <Button type="button" size="lg" className={PRIMARY_BUTTON_CLASS}>
            로그인
          </Button>
          <div className="flex justify-between">
            <Button
              type="button"
              variant="link"
              className="h-auto p-0 font-semibold text-[#186a5b] underline dark:text-teal-400"
            >
              처음 오셨나요? 첫 로그인 설정
            </Button>
            <Button type="button" variant="link" className="h-auto p-0 text-muted-foreground underline">
              비밀번호 찾기
            </Button>
          </div>
        </fieldset>

        <Divider label="관리자 전용 (준비 중)" />
        <Button type="button" variant="outline" size="lg" className="w-full" disabled>
          관리자
        </Button>

        <Button type="button" variant="link" className="self-center text-foreground underline" onClick={onHome}>
          홈으로
        </Button>
      </section>
    </main>
  );
}
