import { useEffect, useRef, useState } from "react";

export type Facing = "front" | "back" | "left" | "right";
export type Point = { x: number; y: number };
export type WalkStep = Point & { facing: Facing; ms: number };

const FRONT = [
  "....oooooo....",
  "..oohhhhhhoo..",
  ".ohhHHHhhhhho.",
  ".ohhhhhhhhhho.",
  "tohhhhhhhhhhot",
  "tohsshsshsshot",
  "tosggssssggsot",
  ".ossossssosso.",
  "..osssssssso..",
  "...oyyssyyo...",
  "..oyyyyyyyyo..",
  ".osyyyyyyyyso.",
  ".osyYYYYYYyso.",
  "..oyyyyyyyyo..",
  "...oppppppo...",
  "...oppooppo...",
  "...oppooppo...",
  "...owwoowwo...",
];

const BACK = [
  "....oooooo....",
  "..oohhhhhhoo..",
  ".ohhHHHhhhhho.",
  ".ohhhhhhhhhho.",
  "tohhhhhhhhhhot",
  "tohhhhhhhhhhot",
  "tohhhhhhhhhhot",
  ".ohhhhhhhhhho.",
  "..ohhhhhhhho..",
  "...oYYYYYYo...",
  "..oyyYYYYyyo..",
  ".osyyyyyyyyso.",
  ".osyyyyyyyyso.",
  "..oyyyyyyyyo..",
  "...oppppppo...",
  "...oppooppo...",
  "...oppooppo...",
  "...owwoowwo...",
];

const SIDE = [
  "....oooooo....",
  "..oohhhhhhoo..",
  ".ohhHHHhhhhho.",
  ".ohhhhhhhhhho.",
  ".ohhhhhtthhho.",
  ".osshhhtthhho.",
  ".ogogshtthhho.",
  ".osssssshhho..",
  "..ossssshho...",
  "....oyyyyo....",
  "...oyyyyyyo...",
  "...oyyssyyo...",
  "...oyyyyyyo...",
  "...oYYYYYYo...",
  "....oppppo....",
  "....oppppo....",
  "....oppppo....",
  "...owwwwwo....",
];

/** 스프라이트 글자별 색. 캐릭터마다 palette로 일부만 바꿔 쓴다 */
const PIXEL_COLORS: Record<string, string> = {
  o: "#2b1d22",
  h: "#4b3329",
  H: "#7a5643",
  s: "#f6c79c",
  g: "#2f6f8f",
  t: "#24b3a2",
  y: "#e9a23b",
  Y: "#c97f27",
  p: "#4d5b7d",
  w: "#f4f1ea",
};

const PIXEL = 3;

function PixelPerson({ facing, palette }: { facing: Facing; palette?: Record<string, string> }) {
  const rows = facing === "front" ? FRONT : facing === "back" ? BACK : SIDE;
  return (
    <g transform={facing === "right" ? "scale(-1 1)" : undefined} shapeRendering="crispEdges">
      {rows.flatMap((row, y) =>
        [...row].map((code, x) =>
          code === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={(x - 7) * PIXEL}
              y={(y - rows.length) * PIXEL}
              width={PIXEL}
              height={PIXEL}
              fill={palette?.[code] ?? PIXEL_COLORS[code]}
            />
          ),
        ),
      )}
    </g>
  );
}

export function Sign({ x, y, width, children }: Point & { width: number; children: string }) {
  return (
    <g>
      <rect x={x - width / 2} y={y} width={width} height="31" rx="3" fill="#2f4034" stroke="#7a5038" strokeWidth="2.5" />
      <text x={x} y={y + 21} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff3d6">
        {children}
      </text>
    </g>
  );
}

export function NameTag({ x, y, active = false, children }: Point & { active?: boolean; children: string }) {
  return (
    <g>
      <rect
        x={x - 33}
        y={y}
        width="66"
        height="22"
        rx="5"
        fill={active ? "#e3fbf1" : "#fffaf0"}
        stroke={active ? "#17806b" : "#d9c6a5"}
        strokeWidth={active ? 2 : 1}
      />
      <circle cx={x - 22} cy={y + 11} r="4" fill={active ? "#10a57c" : "#9a9ca5"} />
      <text x={x + 6} y={y + 15.5} textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b2c2c">
        {children}
      </text>
    </g>
  );
}

export function Plant({ x, y }: Point) {
  return (
    <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
      <path d="M-6 -46h12v8h12v12h-9v8H-9v-8h-9v-12h12z" fill="#3f7a35" />
      <path d="M-3 -43h6v11h9v4H3v8h-6v-14h-9v-4h9z" fill="#76b04c" />
      <path d="M-12 -18h24v6h-3V0H-9v-12h-3z" fill="#7a5038" />
      <path d="M-9 -15H9v3H6v9H-6v-9h-3z" fill="#fbe0b5" />
    </g>
  );
}

export function Bookshelf({ x, y }: Point) {
  return (
    <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
      <rect width="36" height="69" fill="#6b4433" />
      {[4, 26, 48].map((top) => (
        <g key={top}>
          <rect x="4" y={top} width="28" height="17" fill="#3c2a2c" />
          <rect x="5" y={top + 3} width="6" height="14" fill="#e9a23b" />
          <rect x="12" y={top + 1} width="5" height="16" fill="#4f9bb5" />
          <rect x="18" y={top + 4} width="6" height="13" fill="#f3d9a4" />
          <rect x="25" y={top + 2} width="5" height="15" fill="#c9604f" />
        </g>
      ))}
    </g>
  );
}

export function Chair({ x, y }: Point) {
  return (
    <g shapeRendering="crispEdges">
      <rect x={x} y={y - 32} width="32" height="32" fill="#5b4a58" />
      <rect x={x + 3} y={y - 29} width="26" height="24" fill="#7d6a79" />
    </g>
  );
}

/** x, y는 책상 상판의 중앙 위쪽 */
export function Desk({ x, y, active = false }: Point & { active?: boolean }) {
  return (
    <g transform={`translate(${x - 52} ${y})`} shapeRendering="crispEdges">
      <rect x="4" y="30" width="12" height="10" fill="#6b4433" />
      <rect x="88" y="30" width="12" height="10" fill="#6b4433" />
      <rect width="104" height="33" fill="#7a5038" />
      <rect x="2" y="2" width="100" height="20" fill="#f7bd75" />
      <rect x="2" y="22" width="100" height="8" fill="#c98549" />
      <rect x="84" y="6" width="12" height="12" fill="#fff3d6" />
      <rect x="22" y="6" width="8" height="10" fill="#2c3b4d" />
      <rect x="15" y="14" width="22" height="4" fill="#2c3b4d" />
      <rect x="10" y="-18" width="33" height="26" fill="#2c3b4d" />
      <rect x="13" y="-15" width="27" height="19" fill={active ? "#174a5e" : "#4a5a68"} />
      {active && (
        <g className="motion-safe:animate-pulse">
          <rect x="16" y="-12" width="14" height="2" fill="#7be3d0" />
          <rect x="19" y="-7" width="17" height="2" fill="#f5c76a" />
          <rect x="16" y="-2" width="11" height="2" fill="#7be3d0" />
        </g>
      )}
    </g>
  );
}

/** steps를 차례로 걸어 자리에 앉는 입장 연출. step -1은 출입문 앞, steps.length는 착석. startSeated면 연출 없이 앉아 있다 */
export function useEntrance(steps: WalkStep[], startSeated = false) {
  const [step, setStep] = useState(() =>
    startSeated || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? steps.length : -1,
  );
  const seated = step >= steps.length;

  useEffect(() => {
    if (seated) {
      return;
    }
    const delay = step < 0 ? 400 : steps[step].ms;
    const timer = window.setTimeout(() => setStep(step + 1), delay);
    return () => window.clearTimeout(timer);
  }, [step, seated, steps]);

  return { current: step < 0 ? null : steps[Math.min(step, steps.length - 1)], seated };
}

type WalkerProps = {
  door: Point;
  current: WalkStep | null;
  seated: boolean;
  name: string;
  palette?: Record<string, string>;
};

export function Walker({ door, current, seated, name, palette }: WalkerProps) {
  const position = current ?? door;
  const facing: Facing = seated ? "front" : (current?.facing ?? "back");
  const walking = !seated && current !== null;
  return (
    <g
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        transition: walking ? `transform ${current.ms}ms linear` : undefined,
      }}
    >
      <g className={walking ? "workshop-walk" : undefined}>
        <PixelPerson facing={facing} palette={palette} />
      </g>
      {!seated && <NameTag x={0} y={-80} active>{name}</NameTag>}
    </g>
  );
}

/** 좁은 화면에서 평면도를 가운데부터 보여주는 스크롤 영역 ref */
export function useCenteredScroll() {
  const mapRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const map = mapRef.current;
    if (map) {
      map.scrollLeft = (map.scrollWidth - map.clientWidth) / 2;
    }
  }, []);
  return mapRef;
}
