import type { CSSProperties } from "react";

function Screw({ style }: { style: CSSProperties }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      style={{ position: "absolute", ...style }}
    >
      <circle cx="7" cy="7" r="5.8" stroke="rgba(205,127,50,0.38)" strokeWidth="0.9" />
      <line x1="7" y1="3.2" x2="7" y2="10.8" stroke="rgba(205,127,50,0.32)" strokeWidth="1.3" />
      <line x1="3.2" y1="7" x2="10.8" y2="7" stroke="rgba(205,127,50,0.32)" strokeWidth="1.3" />
    </svg>
  );
}

export default function Bezel() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 99,
      }}
    >
      {/* Panel border */}
      <div
        style={{
          position: "absolute",
          inset: "10px",
          border: "1px solid rgba(205,127,50,0.1)",
        }}
      />

      {/* Corner screws */}
      <Screw style={{ top: "3px",    left: "3px"    }} />
      <Screw style={{ top: "3px",    right: "3px"   }} />
      <Screw style={{ bottom: "3px", left: "3px"    }} />
      <Screw style={{ bottom: "3px", right: "3px"   }} />
    </div>
  );
}
