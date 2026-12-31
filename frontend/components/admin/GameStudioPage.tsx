import { Building2, Gamepad2 } from "lucide-react";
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

/** 사무실 그림 속 게이머와 같은 보라색 머리와 옷 */
const GAMER_PALETTE = { h: "#6b3f86", H: "#9a68b8", y: "#a259c4", Y: "#7c3f9c", t: "#4fc3e8", g: "#f6c79c" };

const DOOR: Point = { x: 636, y: 606 };

/** 출입문 → 가운데 통로 → 게이머 자리. 좌표는 캐릭터 발 위치 */
const WALK_STEPS: WalkStep[] = [
  { x: 636, y: 500, facing: "back", ms: 800 },
  { x: 536, y: 500, facing: "left", ms: 600 },
  { x: 536, y: 336, facing: "back", ms: 900 },
  { x: 652, y: 336, facing: "right", ms: 700 },
];

const TEAM_DESKS = [
  { name: "게임 기획", x: 290, y: 330 },
  { name: "그래픽", x: 290, y: 480 },
  { name: "사운드", x: 984, y: 330 },
  { name: "플레이 테스트", x: 984, y: 480 },
];

const REPORT_PLAN = [
  { label: "실행 시각", value: "매일 07:00 (KST)" },
  { label: "대상 저장소", value: "ALEX-seungkwon/ASSISTANT" },
  { label: "확인 범위", value: "전날 18:00 ~ 당일 07:00의 커밋 · PR · 이슈" },
  { label: "보고 형식", value: "되는 것 · 안 되는 것 · 다음 할 일 · 근거 커밋 링크" },
  { label: "받는 주소", value: "미정" },
];

function ArcadeMachine({ x, y, color }: Point & { color: string }) {
  return (
    <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
      <rect width="56" height="116" fill="#1b1730" />
      <rect x="4" y="4" width="48" height="108" fill={color} />
      <rect x="8" y="8" width="40" height="12" fill="#ffe58a" />
      <rect x="8" y="26" width="40" height="34" fill="#12202f" />
      <g className="motion-safe:animate-pulse">
        <rect x="14" y="32" width="6" height="6" fill="#ff7aa8" />
        <rect x="26" y="32" width="6" height="6" fill="#ff7aa8" />
        <rect x="38" y="32" width="6" height="6" fill="#ff7aa8" />
        <rect x="24" y="50" width="10" height="5" fill="#7be3d0" />
      </g>
      <rect x="4" y="66" width="48" height="14" fill="#2b2547" />
      <rect x="13" y="62" width="4" height="12" fill="#e8e4f5" />
      <rect x="11" y="59" width="8" height="6" fill="#ff5d5d" />
      <rect x="30" y="70" width="6" height="5" fill="#7be3d0" />
      <rect x="40" y="70" width="6" height="5" fill="#ffd45e" />
      <rect x="20" y="90" width="16" height="12" fill="#1b1730" />
    </g>
  );
}

function BeanBag({ x, y, color }: Point & { color: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx="34" ry="22" fill="#1b1730" opacity="0.35" />
      <path d={`M${x - 32} ${y - 4}q4 -36 32 -36t32 36q-4 18 -32 18t-32 -18z`} fill={color} stroke="#1b1730" strokeWidth="3" />
    </g>
  );
}

/** 벽면 전광판: 아직 등록되지 않은 보고 루틴의 상태를 보여준다 */
function ReportBoard() {
  return (
    <g>
      <rect x="456" y="70" width="360" height="136" rx="6" fill="#1b1730" stroke="#7be3d0" strokeWidth="3" />
      <text x="636" y="106" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">
        지난밤 개발 보고
      </text>
      <text x="636" y="146" textAnchor="middle" fontSize="26" fontWeight="700" fill="#7be3d0">
        매일 07:00 KST
      </text>
      <text x="636" y="182" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffd45e">
        루틴 등록 전
      </text>
    </g>
  );
}

type GameStudioPageProps = {
  onBack: () => void;
};

export function GameStudioPage({ onBack }: GameStudioPageProps) {
  const { current, seated } = useEntrance(WALK_STEPS);
  const mapRef = useCenteredScroll();

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Gamepad2 className="size-6 text-purple-700" aria-hidden="true" />
          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">게임 개발실</h1>
          <span role="status" className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800">
            {seated ? "게이머 작업 중" : "게이머 입장 중"}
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

      <section ref={mapRef} aria-label="게임 개발실 평면도" className="overflow-x-auto">
        <svg
          viewBox="0 0 1272 620"
          role="img"
          aria-label="게이머 자리, 팀 책상, 오락기, 개발 보고 전광판이 있는 픽셀아트 게임 개발실"
          className="block w-full min-w-[820px] select-none"
        >
          <defs>
            <pattern id="game-studio-tile" width="48" height="48" patternUnits="userSpaceOnUse">
              <rect width="48" height="48" fill="#5a5088" />
              <path d="M0 0h24v24H0zM24 24h24v24H24z" fill="#625894" />
            </pattern>
          </defs>

          <rect width="1272" height="620" rx="12" fill="#1b1730" />
          <rect x="14" y="14" width="1244" height="582" fill="url(#game-studio-tile)" />
          <rect x="14" y="14" width="1244" height="210" fill="#352d5c" />
          <rect x="14" y="218" width="1244" height="8" fill="#1b1730" />
          <path d="M14 48h1244" stroke="#e06bc0" strokeWidth="4" />
          <path d="M14 56h1244" stroke="#4fc3e8" strokeWidth="2" />

          <Sign x={636} y={24} width={130}>게임 개발실</Sign>
          <ReportBoard />

          <ArcadeMachine x={70} y={126} color="#d9578f" />
          <ArcadeMachine x={140} y={126} color="#3f9bc4" />
          <ArcadeMachine x={210} y={126} color="#e08a3a" />
          <Bookshelf x={1010} y={152} />
          <Bookshelf x={1052} y={152} />
          <Bookshelf x={1094} y={152} />
          <Plant x={350} y={238} />
          <Plant x={924} y={238} />
          <Plant x={1190} y={238} />

          <rect x="478" y="264" width="316" height="170" rx="14" fill="#7a4fa0" stroke="#e06bc0" strokeWidth="3" />

          {TEAM_DESKS.map((desk) => (
            <g key={desk.name}>
              <text x={desk.x} y={desk.y - 44} textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">
                {desk.name}
              </text>
              <Chair x={desk.x} y={desk.y + 8} />
              <Desk x={desk.x} y={desk.y} />
              <NameTag x={desk.x + 15} y={desk.y + 31}>빈 자리</NameTag>
            </g>
          ))}

          <BeanBag x={90} y={420} color="#4fc3e8" />
          <BeanBag x={90} y={520} color="#e06bc0" />
          <BeanBag x={1180} y={420} color="#ffd45e" />
          <BeanBag x={1180} y={520} color="#7be3d0" />

          <rect x="562" y="594" width="150" height="26" fill="#3a3157" />
          <rect x="572" y="594" width="130" height="16" fill="#8d7bc0" />

          <Chair x={636} y={330} />
          <Walker door={DOOR} current={current} seated={seated} name="게이머" palette={GAMER_PALETTE} />
          <Desk x={637} y={324} active={seated} />
          {seated && <NameTag x={652} y={356} active>게이머</NameTag>}
        </svg>
      </section>

      <section
        aria-labelledby="night-report-title"
        className="mt-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm"
      >
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="night-report-title" className="font-bold text-slate-900">
            지난밤 개발 보고
          </h2>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">등록 전</span>
        </div>
        <p className="mt-1 text-sm text-slate-600">받는 주소가 정해지면 루틴을 등록합니다. 지금은 메일이 발송되지 않습니다.</p>
        <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          {REPORT_PLAN.map((item) => (
            <div key={item.label} className="sm:contents">
              <dt className="font-semibold text-slate-500">{item.label}</dt>
              <dd className="break-words text-slate-800">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
