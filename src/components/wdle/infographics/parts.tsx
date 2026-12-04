import type { ReactNode } from "react";

/**
 * Shared SVG building blocks for WDLE concept infographics.
 * All diagrams use a consistent palette + typography and scale via viewBox.
 * Palette: navy #0B1F3A, electric #2563EB, cyan #06B6D4, amber #F59E0B,
 * green #10B981, red #EF4444, slate #64748B, light #F1F5F9.
 */

export const C = {
  navy: "#0B1F3A",
  navySoft: "#1F4067",
  electric: "#2563EB",
  electricSoft: "#DBEAFE",
  cyan: "#06B6D4",
  cyanSoft: "#CFFAFE",
  amber: "#F59E0B",
  amberSoft: "#FEF3C7",
  green: "#10B981",
  greenSoft: "#D1FAE5",
  red: "#EF4444",
  redSoft: "#FEE2E2",
  violet: "#8B5CF6",
  violetSoft: "#EDE9FE",
  slate: "#64748B",
  slateSoft: "#F1F5F9",
  border: "#CBD5E1",
  white: "#FFFFFF",
} as const;

export function Box({
  x, y, w, h, fill, stroke, rx = 10, dashed = false, children,
}: {
  x: number; y: number; w: number; h: number; fill: string; stroke?: string;
  rx?: number; dashed?: boolean; children?: ReactNode;
}) {
  return (
    <g>
      <rect
        x={x} y={y} width={w} height={h} rx={rx}
        fill={fill}
        stroke={stroke ?? fill}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      {children}
    </g>
  );
}

export function Txt({
  x, y, children, size = 13, fill = C.navy, weight = 500, anchor = "middle", italic = false,
}: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string;
  weight?: number | string; anchor?: "start" | "middle" | "end"; italic?: boolean;
}) {
  return (
    <text
      x={x} y={y} fontSize={size} fill={fill} fontWeight={weight}
      textAnchor={anchor} fontStyle={italic ? "italic" : undefined}
      fontFamily="var(--font-geist-sans), sans-serif"
    >
      {children}
    </text>
  );
}

/** Horizontal or vertical arrow with marker defined once per svg (see <Defs/>) */
export function Arrow({
  x1, y1, x2, y2, color = C.slate, label, labelOffset = 0, dashed = false, width = 2,
}: {
  x1: number; y1: number; x2: number; y2: number; color?: string;
  label?: string; labelOffset?: number; dashed?: boolean; width?: number;
}) {
  return (
    <g>
      <line
        x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width}
        strokeDasharray={dashed ? "6 4" : undefined} markerEnd="url(#wdle-arrow)"
      />
      {label && (
        <Txt
          x={(x1 + x2) / 2 + (x1 === x2 ? 10 + labelOffset : 0)}
          y={(y1 + y2) / 2 - 6 + (y1 === y2 ? labelOffset : 0)}
          size={11} fill={color} weight={600}
          anchor={x1 === x2 ? "start" : "middle"}
        >
          {label}
        </Txt>
      )}
    </g>
  );
}

export function StepBadge({ x, y, n, color = C.electric }: { x: number; y: number; n: number | string; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill={color} />
      <Txt x={x} y={y + 4} size={11.5} fill={C.white} weight={700}>{n}</Txt>
    </g>
  );
}

export function PersonIcon({ x, y, s = 1, color = C.navy }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <circle cx={0} cy={-8} r={6} fill={color} />
      <path d="M -11 12 Q 0 -2 11 12 Z" fill={color} />
    </g>
  );
}

export function ScreenIcon({ x, y, w = 44, h = 30, color = C.electric }: { x: number; y: number; w?: number; h?: number; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={C.white} stroke={color} strokeWidth={2} />
      <line x1={x + w * 0.2} y1={y + h + 6} x2={x + w * 0.8} y2={y + h + 6} stroke={color} strokeWidth={2} />
      <line x1={x + w / 2} y1={y + h} x2={x + w / 2} y2={y + h + 6} stroke={color} strokeWidth={2} />
      <rect x={x + 5} y={y + 5} width={w - 10} height={5} rx={2} fill={color} opacity={0.85} />
      <rect x={x + 5} y={y + 14} width={w - 20} height={4} rx={2} fill={C.border} />
      <rect x={x + 5} y={y + 21} width={w - 14} height={4} rx={2} fill={C.border} />
    </g>
  );
}

export function ServerIcon({ x, y, color = C.navy }: { x: number; y: number; color?: string }) {
  return (
    <g>
      {[0, 16, 32].map((dy) => (
        <g key={dy}>
          <rect x={x} y={y + dy} width={48} height={13} rx={3} fill={color} />
          <circle cx={x + 8} cy={y + dy + 6.5} r={2} fill="#4ADE80" />
          <line x1={x + 16} y1={y + dy + 6.5} x2={x + 42} y2={y + dy + 6.5} stroke={C.white} strokeWidth={2} opacity={0.55} />
        </g>
      ))}
    </g>
  );
}

export function DatabaseIcon({ x, y, color = C.violet }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <ellipse cx={x + 20} cy={y + 6} rx={20} ry={6} fill={color} />
      <path d={`M ${x} ${y + 6} v 26 a 20 6 0 0 0 40 0 v -26`} fill={color} opacity={0.9} />
      <ellipse cx={x + 20} cy={y + 6} rx={20} ry={6} fill={color} opacity={0.4} stroke={C.white} strokeDasharray="3 3" />
    </g>
  );
}

export function GlobeIcon({ x, y, r = 16, color = C.cyan }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={C.white} stroke={color} strokeWidth={2} />
      <ellipse cx={x} cy={y} rx={r * 0.45} ry={r} fill="none" stroke={color} strokeWidth={1.4} />
      <line x1={x - r} y1={y} x2={x + r} y2={y} stroke={color} strokeWidth={1.4} />
      <path d={`M ${x - r * 0.85} ${y - r * 0.45} Q ${x} ${y - r * 0.75} ${x + r * 0.85} ${y - r * 0.45}`} fill="none" stroke={color} strokeWidth={1.4} />
      <path d={`M ${x - r * 0.85} ${y + r * 0.45} Q ${x} ${y + r * 0.75} ${x + r * 0.85} ${y + r * 0.45}`} fill="none" stroke={color} strokeWidth={1.4} />
    </g>
  );
}

export interface DiagramProps {
  /** unique id suffix so multiple instances can coexist */
  uid?: string;
}

export function Defs() {
  return (
    <defs>
      <marker id="wdle-arrow" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto">
        <path d="M0,0 L9,4 L0,8 z" fill="context-stroke" />
      </marker>
    </defs>
  );
}
