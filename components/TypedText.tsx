"use client";
import { useEffect, useRef, useState } from "react";

export default function TypedText({
  text,
  speed = 28,
  onDone,
  className,
  style,
}: {
  text: string;
  speed?: number;
  onDone?: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let active = true;
    let i = 0;
    setDisplayed("");
    setDone(false);

    const tick = () => {
      if (!active) return;
      if (i >= text.length) {
        setDone(true);
        onDoneRef.current?.();
        return;
      }
      setDisplayed(text.slice(0, i + 1));
      i++;
      setTimeout(tick, speed + Math.random() * 10);
    };

    const id = setTimeout(tick, 0);
    return () => { active = false; clearTimeout(id); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className={className} style={style}>
      {displayed}
      {!done && <span className="cursor" />}
    </span>
  );
}
