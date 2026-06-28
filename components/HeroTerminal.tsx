"use client";
import { useCallback, useEffect, useState } from "react";
import BootSequence from "./BootSequence";
import TypedText from "./TypedText";

const SEQUENCE: { cmd: string; output: React.ReactNode }[] = [
  {
    cmd: "whoami",
    output: (
      <div style={{ marginTop: "2px" }}>
        <div>
          <span style={{ color: "var(--green)" }}>Enrique Calacuayo</span>
          {" — Biomedical Engineer · Electronics · Software"}
        </div>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          marginTop: "3px",
          background: "var(--red)",
          color: "#fff",
          fontSize: "11.5px",
          padding: "1px 7px 1px 5px",
        }}>
          <span>San Luis Potosí, México ·</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dc.png" alt="DCircuits" style={{ height: "14px", width: "auto", filter: "brightness(0) invert(1)" }} />
        </div>
      </div>
    ),
  },
  {
    cmd: "cat skills.txt",
    output: (
      <div style={{ marginTop: "4px", lineHeight: "1.9" }}>
        {[
          ["hardware", "PCB design, professional fabrication & assembly"],
          ["firmware", "STM32, ARM Cortex-M, FreeRTOS, bare-metal C/C++"],
          ["software", "Linux, Python, TypeScript, Next.js, SQL, networking & servers"],
          ["field",    "industrial automation & instrumentation"],
          ["other",    "coffee business owner"],
        ].map(([k, v]) => (
          <div key={k}>
            <span style={{ color: "var(--copper)" }}>{k}: </span>
            {k === "other" ? (
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "#dfc9a0",
                color: "#2d1508",
                fontSize: "11.5px",
                padding: "1px 7px 1px 6px",
              }}>
                <span>{v}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/ExpresoLogo.png" alt="Expreso 501" style={{ height: "13px", width: "auto" }} />
              </span>
            ) : (
              <span style={{ color: "var(--text)" }}>{v}</span>
            )}
          </div>
        ))}
      </div>
    ),
  },
  {
    cmd: "ls projects/",
    output: (
      <div style={{ marginTop: "4px", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <span style={{ color: "var(--blue)" }}>multi-axis-motion-controller/</span>
        <span style={{ color: "var(--blue)" }}>pulse-generator/</span>
        <span style={{ color: "var(--dim)" }}>more-coming/</span>
      </div>
    ),
  },
];

interface DoneStep { cmd: string; output: React.ReactNode }

export default function HeroTerminal() {
  // seqIdx: -1 = boot in progress, 0..N-1 = typing that cmd, N = all done
  const [seqIdx, setSeqIdx] = useState(-1);
  const [done, setDone] = useState<DoneStep[]>([]);

  const handleBootDone = useCallback(() => {
    setSeqIdx(0);
  }, []);

  // When a TypedText finishes, show output then move to next cmd
  const handleCmdTyped = useCallback((idx: number) => {
    setTimeout(() => {
      setDone((prev) => [...prev, { cmd: SEQUENCE[idx].cmd, output: SEQUENCE[idx].output }]);
      const next = idx + 1;
      setTimeout(() => setSeqIdx(next), 300);
    }, 200);
  }, []);

  const typing = seqIdx >= 0 && seqIdx < SEQUENCE.length;
  const finished = seqIdx >= SEQUENCE.length;

  return (
    <div className="term-box" style={{ width: "100%" }}>
      <div className="term-titlebar">
        <span className="dot-red" />
        <span className="dot-amber" />
        <span className="dot-green" />
        <span style={{ marginLeft: "8px" }}>enriquecalacuayo@dcircuits — bash</span>
      </div>

      <BootSequence onDone={handleBootDone} />

      {(done.length > 0 || typing || finished) && (
        <div style={{ padding: "0.25rem 1.25rem 1.25rem", fontSize: "12.5px" }}>
          {/* Completed cmd+output pairs */}
          {done.map((step, i) => (
            <div key={i}>
              <div style={{ display: "flex", alignItems: "baseline", marginTop: "0.6rem" }}>
                <span style={{ color: "var(--green)", marginRight: "6px", fontWeight: 700 }}>$</span>
                <span style={{ color: "var(--text)" }}>{step.cmd}</span>
              </div>
              <div>{step.output}</div>
            </div>
          ))}

          {/* Currently typing */}
          {typing && (
            <div style={{ display: "flex", alignItems: "baseline", marginTop: "0.6rem" }}>
              <span style={{ color: "var(--green)", marginRight: "6px", fontWeight: 700 }}>$</span>
              <TypedText
                key={seqIdx}
                text={SEQUENCE[seqIdx].cmd}
                speed={24}
                onDone={() => handleCmdTyped(seqIdx)}
                style={{ color: "var(--text)" }}
              />
            </div>
          )}

          {/* Idle cursor after all done */}
          {finished && (
            <div style={{ display: "flex", alignItems: "center", marginTop: "0.6rem" }}>
              <span style={{ color: "var(--green)", marginRight: "6px", fontWeight: 700 }}>$</span>
              <span className="cursor" style={{ color: "var(--green)" }} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
