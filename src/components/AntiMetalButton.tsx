import React from "react"


const DoubleChevron = ({ index, dotColor }: { index: number; dotColor: string }) => {
  const base = index * 0.12
  const dots = [
    { cx: 2, cy: 2, d: 0 },
    { cx: 5, cy: 5, d: 0.05 },
    { cx: 8, cy: 8, d: 0.1 },
    { cx: 5, cy: 11, d: 0.15 },
    { cx: 2, cy: 14, d: 0.2 },
    { cx: 6, cy: 2, d: 0.05 },
    { cx: 9, cy: 5, d: 0.1 },
    { cx: 12, cy: 8, d: 0.15 },
    { cx: 9, cy: 11, d: 0.2 },
    { cx: 6, cy: 14, d: 0.25 },
  ]

  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0, overflow: "visible" }}
    >
      <g fill={dotColor}>
        {dots.map((p, i) => (
          <circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r="1"
            className="bd-dot"
            style={{ animationDelay: `${base + p.d}s` }}
          />
        ))}
      </g>
    </svg>
  )
}


export interface AntiMetalButtonProps {
  className?: string
  children?: React.ReactNode
  label?: string
  accentFrom?: string
  accentTo?: string
  dotColor?: string
  onClick?: () => void
  href?: string
}


export default function AntiMetalButton({
  className,
  children,
  label,
  accentFrom = "#daf407",
  accentTo = "#b8a000",
  dotColor = "#0a0a0a",
  onClick,
  href,
}: AntiMetalButtonProps) {
  const content = label ?? children ?? "Book a demo"
  const Tag = href ? "a" : "button"

  return (
    <Tag
      href={href}
      onClick={onClick}
      className={`amb-btn ${className || ""}`}
      style={{
        position: "relative",
        display: "inline-flex",
        height: "44px",
        width: "144px",
        overflow: "hidden",
        borderRadius: "12px",
        background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.18)",
        transition: "transform 0.1s",
        cursor: "pointer",
        border: "none",
        outline: "none",
      }}
    >
      <style>{`
        @keyframes bd-dot-wave {
          0%, 70%, 100% { opacity: 0.25; transform: scale(0.85); }
          35% { opacity: 1; transform: scale(1); }
        }
        .bd-dot {
          transform-box: fill-box;
          transform-origin: center;
          animation: bd-dot-wave 1.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .bd-dot { animation: none; opacity: 1; }
        }
        .amb-content {
          position: absolute;
          inset-block: 0;
          right: 16px;
          display: flex;
          align-items: center;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: #ffffff;
        }
        .amb-accent {
          position: absolute;
          bottom: 4px;
          left: 4px;
          top: 4px;
          z-index: 10;
          display: flex;
          width: 36px;
          align-items: center;
          justify-content: flex-start;
          gap: 10px;
          overflow: hidden;
          border-radius: 6px;
          padding-left: 12px;
          padding-right: 10px;
          transition: width 0.2s cubic-bezier(0.65, 0, 0.35, 1), gap 0.2s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .amb-btn:hover .amb-accent {
          width: calc(100% - 8px);
        }
        .amb-btn:active {
          transform: scale(0.98);
        }
        .amb-btn:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 2px;
        }
      `}</style>

      <span className="amb-content">
        {content}
      </span>

      <span
        aria-hidden="true"
        className="amb-accent"
        style={{
          background: `linear-gradient(180deg, ${accentFrom} 0%, ${accentTo} 100%)`,
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)",
        }}
      >
        <DoubleChevron index={0} dotColor={dotColor} />
        <DoubleChevron index={1} dotColor={dotColor} />
        <DoubleChevron index={2} dotColor={dotColor} />
        <DoubleChevron index={3} dotColor={dotColor} />
        <DoubleChevron index={4} dotColor={dotColor} />
      </span>
    </Tag>
  )
}


