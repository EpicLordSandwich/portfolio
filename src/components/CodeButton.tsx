import * as React from "react";

const SNIPPETS = [
  "<div>", "</div>", "<body>", "<button>", "</button>", "<span>", "<main>", "<section>",
  "class=", "id=", "href=", "style=", "data-x=", "aria-label=", "<nav>", "<a>", "</a>",
  "onClick=", "onHover=", "const", "=>", "{}", "[]", "null", "true",
];

export interface CodeButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function CodeButton({ label = "Napíš nám:", href, onClick, className }: CodeButtonProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [hover, setHover] = React.useState(false);
  const [cursor, setCursor] = React.useState({ x: 0, y: 0 });
  const [snippets, setSnippets] = React.useState<{ id: number; text: string; x: number; y: number; life: number }[]>([]);

  React.useEffect(() => {
    if (!hover) { setSnippets([]); return; }
    const interval = setInterval(() => {
      setSnippets((prev) => {
        const next = prev
          .map((s) => ({ ...s, life: s.life - 1 }))
          .filter((s) => s.life > 0);
        // spawn 1-2 new snippets near cursor
        const count = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          if (next.length >= 5) break;
          const text = SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)];
          const angle = Math.random() * Math.PI * 2;
          const dist = 30 + Math.random() * 60;
          next.push({
            id: Math.random(),
            text,
            x: cursor.x + Math.cos(angle) * dist,
            y: cursor.y + Math.sin(angle) * dist,
            life: 8 + Math.floor(Math.random() * 12),
          });
        }
        return next;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [hover, cursor]);

  const Tag = href ? "a" : "button";

  return (
    <div
      ref={rootRef}
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setSnippets([]); }}
      onMouseMove={(e) => {
        const r = rootRef.current?.getBoundingClientRect();
        if (r) setCursor({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
    >
      <Tag
        href={href}
        onClick={onClick}
        className={className}
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          height: "40px",
          padding: "0 1.25rem",
          fontFamily: '"Fira Code", ui-monospace, Menlo, monospace',
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          border: "1px solid #daf407",
          borderRadius: "0",
          cursor: "pointer",
          transition: "background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease",
          background: hover ? "#daf407" : "#0a0a0a",
          color: hover ? "#0a0a0a" : "#daf407",
          boxShadow: "none",
          outline: "none",
        }}
      >
        {label}
      </Tag>
      {hover && snippets.map((s) => (
        <span
          key={s.id}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            fontFamily: '"Fira Code", ui-monospace, Menlo, monospace',
            fontSize: "0.75rem",
            color: "#daf407",
            pointerEvents: "none",
            whiteSpace: "nowrap",
            opacity: Math.min(1, s.life / 4),
            transform: `translate(-50%, -50%) scale(${0.8 + (s.life / 20) * 0.4})`,
            transition: "opacity 0.1s",
            textShadow: "0 0 4px rgba(218, 244, 7, 0.6)",
            zIndex: 100,
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}
