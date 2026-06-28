import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

      {/* Header as terminal command */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "0.5rem" }}>
          <span style={{ color: "var(--green)" }}>$</span> ls -la projects/
        </div>
        <h1 style={{ fontSize: "1.4rem", color: "var(--text)", fontWeight: 600 }}>
          projects<span style={{ color: "var(--copper)" }}>/</span>
        </h1>
        <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "0.25rem" }}>
          total {projects.length} · all client work is anonymized per NDA
        </div>
      </div>

      {/* Project cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {projects.map((p) => (
          <div key={p.slug} className="pcb-card" style={{ padding: "1.75rem", marginTop: "14px" }}>
            <span className="designator">{p.designator}</span>
            <span className="rev-tag">{p.rev}</span>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <div style={{ fontSize: "11px", color: "var(--dim)" }}>{p.date}</div>
              <span className="badge badge-ok">{p.status}</span>
            </div>

            <h2 style={{ fontSize: "16px", color: "var(--text)", fontWeight: 600, marginBottom: "0.6rem", lineHeight: 1.35 }}>
              {p.title}
            </h2>

            <p style={{ color: "var(--muted)", fontSize: "13px", marginBottom: "1rem", lineHeight: 1.75 }}>
              {p.summary}
            </p>

            {/* Specs grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "1px",
              background: "var(--border)",
              border: "1px solid var(--border-dim)",
              marginBottom: "1rem",
              fontSize: "11.5px",
            }}>
              {p.specs.map((s) => (
                <div key={s.label} style={{ background: "var(--bg-surface)", padding: "0.45rem 0.75rem", display: "flex", gap: "0.5rem" }}>
                  <span style={{ color: "var(--copper)", flexShrink: 0 }}>{s.label}:</span>
                  <span style={{ color: "var(--text)" }}>{s.value}</span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "1rem" }}>
              {p.tags.map((t) => (
                <span key={t} className="badge badge-tag">{t}</span>
              ))}
            </div>

            <Link
              href={`/projects/${p.slug}`}
              style={{ color: "var(--copper)", fontSize: "12px", textDecoration: "none", letterSpacing: "0.06em" }}
            >
              $ cat {p.shortTitle}.md →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
