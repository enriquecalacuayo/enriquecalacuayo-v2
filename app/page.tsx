import Link from "next/link";
import HeroTerminal from "@/components/HeroTerminal";
import { projects } from "@/lib/projects";

const WHAT_I_BUILD = [
  { icon: "⬡", label: "PCB Design", desc: "Schematic capture, layout, DFM/DFT review, prototyping" },
  { icon: "⬡", label: "Embedded Firmware", desc: "STM32, ARM Cortex-M, FreeRTOS, bare-metal C/C++" },
  { icon: "⬡", label: "Industrial Automation", desc: "Motion control, pneumatics, opto-isolated I/O, sensors" },
  { icon: "⬡", label: "Operational Software", desc: "Linux-based systems, Python, TypeScript, Next.js, SQL" },
  { icon: "⬡", label: "Full Product Delivery", desc: "From schematic to enclosure — complete hardware builds" },
];

export default function HomePage() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

      {/* ── Hero ── */}
      <section style={{ marginBottom: "3rem" }}>
        <div style={{ marginBottom: "1.25rem" }}>
          <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.12em", marginBottom: "0.4rem" }}>
            # PROFILE
          </div>
          <h1 style={{
            fontSize: "clamp(1.4rem, 4vw, 2rem)",
            color: "var(--text)",
            fontWeight: 600,
            lineHeight: 1.25,
            letterSpacing: "-0.01em",
          }}>
            I build hardware that runs,
            <br />
            <span style={{ color: "var(--green)" }}>firmware that works,</span>
            <br />
            <span style={{ color: "var(--muted)" }}>and software that ships.</span>
          </h1>
        </div>

        <HeroTerminal />
      </section>

      {/* ── What I build ── */}
      <section style={{ marginBottom: "3rem" }}>
        <div className="trace-divider">CAPABILITIES</div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}>
          {WHAT_I_BUILD.map((item) => (
            <div
              key={item.label}
              style={{
                background: "var(--bg-card)",
                padding: "1.1rem 1.25rem",
              }}
            >
              <div style={{ color: "var(--copper)", marginBottom: "0.25rem", fontSize: "12px" }}>
                {item.icon} <span style={{ color: "var(--text)", fontWeight: 600 }}>{item.label}</span>
              </div>
              <div style={{ color: "var(--muted)", fontSize: "12px" }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Recent projects ── */}
      <section style={{ marginBottom: "3rem" }}>
        <div className="trace-divider">RECENT PROJECTS</div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {projects.map((p, i) => (
            <div key={p.slug} className="pcb-card" style={{ padding: "1.5rem", marginTop: "14px" }}>
              <span className="designator">{p.designator}</span>
              <span className="rev-tag">{p.rev}</span>

              <div style={{ fontSize: "11px", color: "var(--dim)", marginBottom: "0.25rem" }}>
                {p.date}
              </div>
              <h2 style={{ fontSize: "15px", color: "var(--text)", fontWeight: 600, marginBottom: "0.5rem", lineHeight: 1.4 }}>
                {p.title}
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "12.5px", marginBottom: "0.75rem", lineHeight: 1.7 }}>
                {p.summary}
              </p>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "1rem" }}>
                {p.tags.map((t) => (
                  <span key={t} className="badge badge-tag">{t}</span>
                ))}
                <span className="badge badge-ok">{p.status}</span>
              </div>
              <Link
                href={`/projects/${p.slug}`}
                style={{
                  color: "var(--copper)",
                  fontSize: "12px",
                  textDecoration: "none",
                  letterSpacing: "0.06em",
                }}
              >
                $ cat {p.shortTitle}.md →
              </Link>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "1.5rem", fontSize: "12px", color: "var(--muted)" }}>
          <Link href="/projects" style={{ color: "var(--green)", textDecoration: "none" }}>
            $ ls projects/ --all
          </Link>
          {" "}→ view all projects
        </div>
      </section>

      {/* ── CTA row ── */}
      <section>
        <div className="trace-divider">GET IN TOUCH</div>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          {[
            { href: "/resume", label: "$ cat resume.md", color: "var(--text)" },
            { href: "/coffee", label: "$ cd coffee/", color: "var(--gold)" },
            { href: "mailto:enriquecalacuayo@gmail.com", label: "$ mail -s contact", color: "var(--green)" },
          ].map((btn) => (
            <Link
              key={btn.href}
              href={btn.href}
              style={{
                color: btn.color,
                border: "1px solid var(--border)",
                padding: "0.5rem 1rem",
                textDecoration: "none",
                fontSize: "12px",
                transition: "border-color 0.2s, background 0.2s",
                background: "var(--bg-card)",
              }}
            >
              {btn.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
