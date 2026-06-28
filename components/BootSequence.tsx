"use client";
import { useEffect, useRef, useState } from "react";

const LINES = [
  { text: "[    0.000000] locating power switch...", cls: "log-dim", ok: true },
  { text: "[    0.000001] pouring gasoline into server...", cls: "log-dim", ok: true },
  { text: "[    0.000002] switching on routers... blowing into them just in case...", cls: "log-dim", ok: true },
  { text: "[    0.000003] WARNING: this webpage is running on an old Oster coffee machine processor", cls: "log-warn" },
  { text: "[    1.589234] Starting coffee.service...", cls: "log-warn", ok: true },
  { text: "[    2.001293] All systems nominal.", cls: "log-ok" },
];

interface BootLine { text: string; cls: string; ok?: boolean }

export default function BootSequence({ onDone }: { onDone?: () => void }) {
  const [visible, setVisible] = useState<BootLine[]>([]);
  const [done, setDone] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let active = true;
    let i = 0;

    const tick = () => {
      if (!active) return;
      if (i >= LINES.length) {
        setDone(true);
        onDoneRef.current?.();
        return;
      }
      const line = LINES[i];
      setVisible((prev) => [...prev, line]);
      i++;
      setTimeout(tick, 100 + Math.random() * 100);
    };

    const id = setTimeout(tick, 150);
    return () => {
      active = false;
      clearTimeout(id);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ fontFamily: "inherit", fontSize: "12px", lineHeight: "1.85", padding: "1rem 1.25rem" }}>
      {visible.map((line, idx) => (
        <div key={idx} className={line.cls} style={{ display: "flex", justifyContent: "space-between" }}>
          <span>{line.text}</span>
          {line.ok && <span className="log-ok" style={{ marginLeft: "1rem", flexShrink: 0 }}>[ OK ]</span>}
        </div>
      ))}
      {!done && <div style={{ color: "var(--dim)" }}><span className="cursor" /></div>}
    </div>
  );
}
