import Link from "next/link";

export default function CoffeePage() {
  return (
    <div className="coffee-theme" style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "0.5rem" }}>
          <span style={{ color: "var(--green)" }}>$</span> cd coffee/ &amp;&amp; ls -la
        </div>
        <h1 style={{ fontSize: "1.4rem", color: "var(--text)", fontWeight: 600, marginBottom: "0.25rem" }}>
          coffee<span style={{ color: "var(--green)" }}>/</span>
        </h1>
        <div style={{ color: "var(--muted)", fontSize: "13px" }}>
          The other side of the operation.
        </div>
      </div>

      {/* About */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.5rem" }}># ABOUT</div>
        <p style={{ color: "var(--text)", fontSize: "13.5px", lineHeight: 1.85, borderLeft: "2px solid var(--green)", paddingLeft: "1rem" }}>
          Alongside the engineering work, I own and operate{" "}
          <span style={{ color: "var(--green)", fontWeight: 600 }}>Expreso 501</span> — a specialty
          coffee business in San Luis Potosí with a fixed café and a fully-equipped mobile pop-up
          that brings the experience to different parts of the city.
          <br /><br />
          The same systems-thinking that goes into hardware design goes into running the coffee operation —
          I built all our internal tooling: ordering flows, inventory tracking, and operational dashboards.
        </p>
      </div>

      {/* Specs box */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}># SPECS</div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
          fontSize: "12px",
        }}>
          {[
            { k: "Name", v: "Expreso 501" },
            { k: "Type", v: "Fixed café + mobile pop-up" },
            { k: "Focus", v: "Espresso · specialty coffee" },
            { k: "City", v: "San Luis Potosí, México" },
            { k: "Status", v: "OPERATIONAL" },
            { k: "Since", v: "2024" },
          ].map((row) => (
            <div key={row.k} style={{ background: "var(--bg-card)", padding: "0.6rem 0.9rem", display: "flex", gap: "0.5rem" }}>
              <span style={{ color: "var(--green)", flexShrink: 0 }}>{row.k}:</span>
              <span style={{ color: "var(--text)" }}>{row.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Link */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}># LINKS</div>
        <a
          href="https://cafeexpreso501.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--green)", fontSize: "12.5px", textDecoration: "none" }}
        >
          cafeexpreso501.com →
        </a>
      </div>

      {/* Back */}
      <Link href="/" style={{ color: "var(--muted)", fontSize: "12px", textDecoration: "none" }}>
        ← $ cd ~/
      </Link>
    </div>
  );
}
