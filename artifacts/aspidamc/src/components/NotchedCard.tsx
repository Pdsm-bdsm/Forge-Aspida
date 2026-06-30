import { ReactNode, CSSProperties, HTMLAttributes } from "react";

export type NotchCorner = "tr" | "br" | "tl" | "bl";

export interface NotchedCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  notch?: NotchCorner | NotchCorner[];
  notchSize?: number;
  bg?: string;
  border?: string;
}

export function NotchedCard({
  children,
  className = "",
  style = {},
  notch = "br",
  notchSize = 28,
  bg = "#FDFCF9",
  border = "#E8E2D0",
  ...rest
}: NotchedCardProps) {
  const n = notchSize;
  const corners = Array.isArray(notch) ? notch : [notch];

  const tl = corners.includes("tl");
  const tr = corners.includes("tr");
  const br = corners.includes("br");
  const bl = corners.includes("bl");

  const pts = [
    tl ? `${n}px 0` : `0 0`,
    tr ? `calc(100% - ${n}px) 0` : `100% 0`,
    tr ? `100% ${n}px` : null,
    br ? `100% calc(100% - ${n}px)` : `100% 100%`,
    br ? `calc(100% - ${n}px) 100%` : null,
    bl ? `${n}px 100%` : `0 100%`,
    bl ? `0 calc(100% - ${n}px)` : null,
    tl ? `0 ${n}px` : null,
  ]
    .filter(Boolean)
    .join(", ");

  const clipPath = `polygon(${pts})`;

  return (
    <div
      className={className}
      style={{
        background: bg,
        border: `1px solid ${border}`,
        clipPath,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}