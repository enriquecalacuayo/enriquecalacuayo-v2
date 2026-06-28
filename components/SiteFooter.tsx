export default function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "1.25rem 1.5rem",
        fontSize: "11px",
        color: "var(--dim)",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.5rem",
        maxWidth: "900px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <span>
        <span style={{ color: "var(--green)" }}>$</span> enriquecalacuayo@dcircuits — biomedical engineer · electronics · software
      </span>
      <span style={{ display: "flex", gap: "1.25rem" }}>
        <a
          href="mailto:enriquecalacuayo@gmail.com"
          style={{ color: "var(--dim)", textDecoration: "none" }}
        >
          email
        </a>
        <a
          href="https://www.linkedin.com/in/enrique-calacuayo-b4096b139/"
          style={{ color: "var(--dim)", textDecoration: "none" }}
          target="_blank"
          rel="noreferrer"
        >
          linkedin
        </a>
        <a
          href="https://instagram.com/enriquecalacuayo"
          style={{ color: "var(--dim)", textDecoration: "none" }}
          target="_blank"
          rel="noreferrer"
        >
          instagram
        </a>
      </span>
    </footer>
  );
}
