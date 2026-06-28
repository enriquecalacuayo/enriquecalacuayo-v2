import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

      {/* Breadcrumb */}
      <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "1.5rem" }}>
        <Link href="/projects" style={{ color: "var(--dim)", textDecoration: "none" }}>projects/</Link>
        <span style={{ color: "var(--copper)" }}> {project.slug}</span>
      </div>

      {/* Header card */}
      <div className="pcb-card" style={{ padding: "1.75rem", marginTop: "14px", marginBottom: "2rem" }}>
        <span className="designator">{project.designator}</span>
        <span className="rev-tag">{project.rev}</span>

        <div style={{ fontSize: "11px", color: "var(--dim)", marginBottom: "0.4rem" }}>{project.date}</div>
        <h1 style={{ fontSize: "1.3rem", color: "var(--text)", fontWeight: 600, lineHeight: 1.35, marginBottom: "0.6rem" }}>
          {project.title}
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "13px", marginBottom: "1rem", lineHeight: 1.75 }}>
          {project.summary}
        </p>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
          {project.tags.map((t) => <span key={t} className="badge badge-tag">{t}</span>)}
          <span className="badge badge-ok">{project.status}</span>
        </div>
      </div>

      {/* Specs */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.6rem" }}>
          # ELECTRICAL CHARACTERISTICS
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border-dim)",
          fontSize: "12px",
        }}>
          {project.specs.map((s) => (
            <div key={s.label} style={{ background: "var(--bg-surface)", padding: "0.6rem 0.9rem", display: "flex", gap: "0.6rem" }}>
              <span style={{ color: "var(--copper)", flexShrink: 0 }}>{s.label}:</span>
              <span style={{ color: "var(--text)" }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Images */}
      {project.images.length > 0 && (
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
            # HARDWARE PHOTOS
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {project.images.map((src) => (
              <div
                key={src}
                style={{ border: "1px solid var(--border)", overflow: "hidden", position: "relative" }}
              >
                <Image
                  src={src}
                  alt={project.title}
                  width={860}
                  height={484}
                  style={{ width: "100%", height: "auto", display: "block", filter: "brightness(0.92) contrast(1.05)" }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* What I did */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
          # WHAT I DID
        </div>
        <div className="term-box">
          <div className="term-titlebar">
            <span className="dot-red" /><span className="dot-amber" /><span className="dot-green" />
            <span style={{ marginLeft: "8px" }}>project-log.txt</span>
          </div>
          <div style={{ padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {project.whatIDid.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "0.75rem", fontSize: "13px" }}>
                <span style={{ color: "var(--copper)", flexShrink: 0, marginTop: "1px" }}>▸</span>
                <span style={{ color: "var(--text)", lineHeight: 1.7 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Result */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
          # TEST RESULTS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          {project.result.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: "0.75rem", fontSize: "13px" }}>
              <span className="log-ok" style={{ flexShrink: 0 }}>[ OK ]</span>
              <span style={{ color: "var(--text)" }}>{r}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Back */}
      <Link
        href="/projects"
        style={{ color: "var(--muted)", fontSize: "12px", textDecoration: "none" }}
      >
        ← $ cd ../
      </Link>
    </div>
  );
}
