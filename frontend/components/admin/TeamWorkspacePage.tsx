import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Building2, Send, UserPlus, Users } from "lucide-react";
import {
  Bookshelf,
  Chair,
  Desk,
  NameTag,
  Plant,
  Sign,
  useCenteredScroll,
  useEntrance,
  Walker,
} from "@/components/admin/pixel-parts";
import type { Point, WalkStep } from "@/components/admin/pixel-parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type MemberId = "developer" | "publisher" | "dba";
type MemberStatus = "away" | "entering" | "seated";

type Member = {
  id: MemberId;
  name: string;
  role: string;
  greeting: string;
  /** 책상 상판의 중앙 위쪽 */
  desk: Point;
  /** 출입문에서 자리까지. 좌표는 캐릭터 발 위치 */
  steps: WalkStep[];
  palette?: Record<string, string>;
};

const DOOR: Point = { x: 430, y: 606 };
const PRODUCER_DESK: Point = { x: 415, y: 264 };
const PRODUCER_PALETTE = { h: "#39404d", H: "#5b6474", y: "#33435c", Y: "#243249", t: "#39404d" };

const MEMBERS: Member[] = [
  {
    id: "developer",
    name: "디벨로퍼",
    role: "계산 · API · 저장 코드",
    greeting: "백엔드 API와 계산 로직을 맡습니다.",
    desk: { x: 170, y: 430 },
    steps: [
      { x: 430, y: 540, facing: "back", ms: 600 },
      { x: 292, y: 540, facing: "left", ms: 800 },
      { x: 292, y: 442, facing: "back", ms: 600 },
      { x: 185, y: 442, facing: "left", ms: 700 },
    ],
  },
  {
    id: "publisher",
    name: "퍼블리셔",
    role: "화면 · 스타일",
    greeting: "입력, 결과, 오류 화면을 맡습니다.",
    desk: { x: 415, y: 430 },
    steps: [
      { x: 430, y: 540, facing: "back", ms: 600 },
      { x: 538, y: 540, facing: "right", ms: 700 },
      { x: 538, y: 442, facing: "back", ms: 600 },
      { x: 430, y: 442, facing: "left", ms: 700 },
    ],
    palette: { h: "#8a4b2f", H: "#b46a45", y: "#d9578f", Y: "#b23f72", t: "#ffd45e" },
  },
  {
    id: "dba",
    name: "DBA",
    role: "테이블 · 제약 조건 · 권한",
    greeting: "테이블 SQL과 접근 권한을 맡습니다.",
    desk: { x: 660, y: 430 },
    steps: [
      { x: 430, y: 540, facing: "back", ms: 600 },
      { x: 566, y: 540, facing: "right", ms: 800 },
      { x: 566, y: 442, facing: "back", ms: 600 },
      { x: 675, y: 442, facing: "right", ms: 700 },
    ],
    palette: { h: "#22252e", H: "#454b5a", y: "#3f9bc4", Y: "#2c7898", t: "#e06bc0" },
  },
];

type ChatMessage = { id: number; sender: string; text: string; kind: "me" | "member" | "notice" };

export type TeamWorkspaceState = {
  status: Record<MemberId, MemberStatus>;
  messages: ChatMessage[];
};

export const INITIAL_TEAM_WORKSPACE: TeamWorkspaceState = {
  status: { developer: "away", publisher: "away", dba: "away" },
  messages: [{ id: 0, sender: "안내", text: "워크스페이스가 열렸습니다. 팀원을 초대해 주세요.", kind: "notice" }],
};

function addMessage(state: TeamWorkspaceState, message: Omit<ChatMessage, "id">): TeamWorkspaceState {
  return { ...state, messages: [...state.messages, { ...message, id: state.messages.length }] };
}

function inviteMember(state: TeamWorkspaceState, member: Member): TeamWorkspaceState {
  if (state.status[member.id] !== "away") {
    return state;
  }
  const next: TeamWorkspaceState = { ...state, status: { ...state.status, [member.id]: "entering" } };
  return addMessage(next, { sender: "안내", text: `${member.name}님을 초대했습니다.`, kind: "notice" });
}

function seatMember(state: TeamWorkspaceState, member: Member): TeamWorkspaceState {
  if (state.status[member.id] !== "entering") {
    return state;
  }
  const seated: TeamWorkspaceState = { ...state, status: { ...state.status, [member.id]: "seated" } };
  const noticed = addMessage(seated, { sender: "안내", text: `${member.name}님이 입장했습니다.`, kind: "notice" });
  return addMessage(noticed, { sender: member.name, text: member.greeting, kind: "member" });
}

/** "퍼블리셔 초대해줘"처럼 초대로 끝나는 말에서 부른 팀원을 찾는다 */
function findInvited(text: string): Member[] {
  if (!/초대(해|해\s?줘|해\s?주세요|하기)?[.!~]*$/.test(text)) {
    return [];
  }
  return MEMBERS.filter((member) => text.toLowerCase().includes(member.name.toLowerCase()));
}

function EnteringMember({ member, alreadySeated, onSeated }: {
  member: Member;
  alreadySeated: boolean;
  onSeated: (member: Member) => void;
}) {
  const { current, seated } = useEntrance(member.steps, alreadySeated);

  useEffect(() => {
    if (seated && !alreadySeated) {
      onSeated(member);
    }
  }, [seated, alreadySeated, member, onSeated]);

  return <Walker door={DOOR} current={current} seated={seated} name={member.name} palette={member.palette} />;
}

type TeamWorkspacePageProps = {
  userName?: string;
  state: TeamWorkspaceState;
  onChange: (update: (previous: TeamWorkspaceState) => TeamWorkspaceState) => void;
  onBack: () => void;
};

export function TeamWorkspacePage({ userName, state, onChange, onBack }: TeamWorkspacePageProps) {
  const [draft, setDraft] = useState("");
  const mapRef = useCenteredScroll();
  const logRef = useRef<HTMLDivElement>(null);
  const present = 1 + MEMBERS.filter((member) => state.status[member.id] === "seated").length;
  const total = MEMBERS.length + 1;

  useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [state.messages.length]);

  function handleSeated(member: Member) {
    onChange((previous) => seatMember(previous, member));
  }

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) {
      return;
    }
    onChange((previous) =>
      findInvited(text).reduce(inviteMember, addMessage(previous, { sender: userName || "프로듀서", text, kind: "me" })),
    );
    setDraft("");
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Users className="size-6 text-teal-700" aria-hidden="true" />
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">팀 워크스페이스</h1>
          <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
            참석 {present} / {total}
          </span>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          className="cursor-pointer border-slate-300 bg-white text-slate-800 hover:bg-slate-100 hover:text-slate-900"
        >
          <Building2 aria-hidden="true" />
          사무실로 이동
        </Button>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section ref={mapRef} aria-label="팀 워크스페이스 평면도" className="overflow-x-auto">
          <svg
            viewBox="0 0 860 620"
            role="img"
            aria-label="프로듀서 자리와 팀원 자리 세 곳이 있는 픽셀아트 워크스페이스"
            className="block w-full min-w-[560px] select-none"
          >
            <defs>
              <pattern id="team-workspace-wood" width="120" height="36" patternUnits="userSpaceOnUse">
                <rect width="120" height="36" fill="#efbd80" />
                <path d="M0 17.5h120M0 35.5h120M30 0v18M90 18v18" stroke="#dda263" strokeWidth="1.5" />
              </pattern>
            </defs>

            <rect width="860" height="620" rx="12" fill="#8a5a45" />
            <rect x="14" y="14" width="832" height="582" fill="url(#team-workspace-wood)" />
            <rect x="14" y="14" width="832" height="160" fill="#fff0cc" />
            <rect x="14" y="168" width="832" height="8" fill="#a9714f" />

            <Sign x={430} y={24} width={140}>팀 워크스페이스</Sign>
            <rect x="290" y="68" width="280" height="84" rx="4" fill="#ffffff" stroke="#7a5038" strokeWidth="4" />
            <text x="430" y="103" textAnchor="middle" fontSize="19" fontWeight="700" fill="#1f5a4f">
              역할 분담 회의
            </text>
            <text x="430" y="132" textAnchor="middle" fontSize="15" fontWeight="700" fill="#7a5038">
              참석 {present} / {total}
            </text>

            <Bookshelf x={60} y={102} />
            <Bookshelf x={100} y={102} />
            <Bookshelf x={724} y={102} />
            <Bookshelf x={764} y={102} />
            <Plant x={200} y={196} />
            <Plant x={660} y={196} />
            <Plant x={50} y={580} />
            <Plant x={810} y={580} />

            <rect x="300" y="206" width="260" height="126" rx="14" fill="#7ba898" stroke="#1f5a4f" strokeWidth="3" />
            <rect x="80" y="366" width="700" height="140" rx="14" fill="#b295ba" stroke="#6d4a6e" strokeWidth="3" />

            <rect x="355" y="594" width="150" height="26" fill="#5f4540" />
            <rect x="365" y="594" width="130" height="16" fill="#b98a60" />

            <Chair x={PRODUCER_DESK.x - 1} y={PRODUCER_DESK.y + 6} />
            <Walker
              door={DOOR}
              current={{ x: PRODUCER_DESK.x + 15, y: PRODUCER_DESK.y + 12, facing: "front", ms: 0 }}
              seated
              name="프로듀서"
              palette={PRODUCER_PALETTE}
            />
            <Desk x={PRODUCER_DESK.x} y={PRODUCER_DESK.y} active />
            <NameTag x={PRODUCER_DESK.x + 15} y={PRODUCER_DESK.y + 32} active>프로듀서</NameTag>

            {MEMBERS.map((member) => (
              <Chair key={member.id} x={member.desk.x - 1} y={member.desk.y + 6} />
            ))}
            {/* 책상을 나중에 그려 앉은 팀원의 다리를 가린다 */}
            {MEMBERS.map((member) => {
              const status = state.status[member.id];
              return (
                <g key={member.id}>
                  {status !== "away" && (
                    <EnteringMember member={member} alreadySeated={status === "seated"} onSeated={handleSeated} />
                  )}
                  <Desk x={member.desk.x} y={member.desk.y} active={status === "seated"} />
                  <NameTag x={member.desk.x + 15} y={member.desk.y + 32} active={status === "seated"}>
                    {status === "seated" ? member.name : "빈 자리"}
                  </NameTag>
                </g>
              );
            })}
          </svg>
        </section>

        <section
          aria-labelledby="team-chat-title"
          className="flex h-[560px] flex-col rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-200 px-4 py-3">
            <h2 id="team-chat-title" className="font-bold text-slate-900">
              팀 대화
            </h2>
            <ul className="mt-2 flex flex-col gap-1.5">
              {MEMBERS.map((member) => {
                const status = state.status[member.id];
                return (
                  <li key={member.id} className="flex items-center justify-between gap-2 text-sm">
                    <span className="min-w-0">
                      <span className="font-semibold text-slate-800">{member.name}</span>
                      <span className="ml-1.5 text-xs text-slate-500">{member.role}</span>
                    </span>
                    {status === "away" ? (
                      <Button
                        type="button"
                        size="sm"
                        aria-label={`${member.name} 초대`}
                        onClick={() => onChange((previous) => inviteMember(previous, member))}
                        className="shrink-0 cursor-pointer bg-teal-700 text-white hover:bg-teal-800"
                      >
                        <UserPlus aria-hidden="true" />
                        초대
                      </Button>
                    ) : (
                      <span className="shrink-0 py-1 text-xs font-bold text-teal-700">
                        {status === "seated" ? "참석 중" : "입장 중"}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-label="대화 내용"
            tabIndex={0}
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 py-3"
          >
            {state.messages.map((message) =>
              message.kind === "notice" ? (
                <p key={message.id} className="text-center text-xs text-slate-500">
                  {message.text}
                </p>
              ) : (
                <div
                  key={message.id}
                  className={message.kind === "me" ? "max-w-[85%] self-end" : "max-w-[85%] self-start"}
                >
                  <p className={`mb-0.5 text-xs text-slate-500 ${message.kind === "me" ? "text-right" : ""}`}>
                    {message.sender}
                  </p>
                  <p
                    className={`rounded-xl px-3 py-2 text-sm break-words whitespace-pre-wrap ${
                      message.kind === "me" ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              ),
            )}
          </div>

          <form onSubmit={handleSend} className="border-t border-slate-200 px-4 py-3">
            <div className="flex gap-2">
              <Input
                value={draft}
                maxLength={500}
                onChange={(event) => setDraft(event.target.value)}
                aria-label="메시지"
                placeholder="예: 퍼블리셔 초대해줘"
                className="h-9 border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 dark:bg-white"
              />
              <Button
                type="submit"
                aria-label="보내기"
                disabled={!draft.trim()}
                className="h-9 cursor-pointer bg-slate-900 text-white hover:bg-slate-800"
              >
                <Send aria-hidden="true" />
              </Button>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">팀원의 답장과 대화 저장은 아직 연결되지 않았습니다.</p>
          </form>
        </section>
      </div>
    </>
  );
}
