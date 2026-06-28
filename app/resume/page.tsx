const EXPERIENCE = [
  {
    hash: "d4a9f31",
    role: "Electronics & Embedded Engineer",
    org: "DCircuits PCBS MX S.A. de C.V.",
    period: "2023 – Present",
    tags: ["STM32", "ESP32", "PCB", "DFM/DFT", "Firmware"],
    items: [
      "Designed production-ready PCBs (DFM/DFT), documentation, and test plans.",
      "Developed firmware for STM32/ESP32 and integrated peripherals and protocols.",
      "Delivered end-to-end hardware+software systems tailored to operational requirements.",
    ],
  },
  {
    hash: "c2b7e05",
    role: "Coffee Business Owner",
    org: "Expreso 501 — Fixed café + pop-up",
    period: "2024 – Present",
    tags: ["Operations", "POS", "Business"],
    items: [
      "Fixed + pop-up café operations, product development, and customer experience in San Luis Potosí.",
      "Built all internal tooling: POS, processes, metrics, and workflow standardization.",
    ],
  },
  {
    hash: "9e3c148",
    role: "Co-founder / Project Lead",
    org: "Airway Medical Technologies",
    period: "2021",
    tags: ["Startup", "Medical", "UASLP"],
    items: [
      "Co-founded a medical technology startup and led engineering projects with university teams.",
      'Awarded "Premio Potosino de Innovación" (2021).',
      "Directed projects with social-service students from the Faculty of Sciences (UASLP).",
    ],
  },
  {
    hash: "7f1a29c",
    role: "Research — Embedded Systems for Healthcare",
    org: "UASLP — Faculty of Sciences & Faculty of Medicine",
    period: "2019 – 2021",
    tags: ["Embedded", "Medical", "PIC", "Arduino"],
    items: [
      "Built a sign-to-text interpreter (Spanish written output) within the Optical Communications group.",
      "Designed a low-cost portable video laryngoscope for intubation support in critical patients (2020).",
      "Developed a hemorrhage measurement device for labor/delivery patients (2021).",
    ],
  },
  {
    hash: "2b8d563",
    role: "Instructor / Teaching Assistant",
    org: "UASLP — Basic Instrumentation & PIC Workshop",
    period: "2021 – 2023",
    tags: ["Teaching", "PIC", "Instrumentation"],
    items: [
      "Taught Basic Instrumentation lab sessions (Jan–Jul 2021, 2022, 2023).",
      "Led a student build of a line-following robot with obstacle avoidance (PIC + Arduino).",
      "Delivered a PIC Microcontroller Programming Workshop (Mar 2022).",
    ],
  },
];

const SKILLS = [
  {
    section: "Electronics & Hardware",
    items: [
      "PCB design (Eagle, Gerber generation/handling)",
      "Schematic capture",
      "DFM / DFT",
      "Analog + digital design",
      "Power (DC/DC, battery)",
      "Prototyping: CNC, UV etching, screen printing",
      "3D enclosures (Fusion 360)",
    ],
  },
  {
    section: "Embedded Systems",
    items: [
      "STM32 (ARM Cortex-M)",
      "ESP32",
      "Microchip PIC",
      "Raspberry Pi / Arduino",
      "RTOS / bare-metal C/C++",
      "ADC, PWM, USB HID",
      "RS-232 / MDB",
      "SD + file systems",
    ],
  },
  {
    section: "Systems (Linux)",
    items: [
      "Arch, Debian/Ubuntu, Raspberry Pi OS",
      "systemd services",
      "SSH",
      "Bash scripting",
      "Networking basics",
      "Imaging / backup",
      "Logging & troubleshooting",
    ],
  },
  {
    section: "Software",
    items: [
      "Laravel / PHP",
      "React / Next.js",
      "TypeScript",
      "Android (Kotlin)",
      "REST APIs",
      "MySQL",
      "Room (offline-first + sync)",
    ],
  },
  {
    section: "Manufacturing & Ops",
    items: [
      "PCB process scaling",
      "QC mindset",
      "Assembly readiness",
      "Process documentation",
      "Cost / lead-time tradeoffs",
      "Vendor / BOM control",
    ],
  },
];

const PUBLICATIONS = [
  {
    title: "Quantitative Validation of Hematocrit Percentage Drop Cutoff Points in Postpartum Hemorrhage: An Automated Gravimetric Approach",
    authors: "V. B. Kway, J. E. Calacuayo-Rojas et al.",
    venue: "Maternal Fetal Medicine · 2025 · 7(1) · DOI 10.1097/FM9.0000000000000255",
    tags: ["Journal Article", "Peer-reviewed", "Open Access"],
    links: [
      { label: "Publisher", href: "https://journals.lww.com/mfm/fulltext/2025/01000/quantitative_validation_of_hematocrit_percentage.2.aspx" },
      { label: "DOI", href: "https://doi.org/10.1097/FM9.0000000000000255" },
      { label: "PMC", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12223011/" },
    ],
  },
  {
    title: "Novel Video-Laryngoscope with Wireless Image Transmission via Wi-Fi towards a Smartphone",
    authors: "M. Guerra-Hernández, G. J. Vidaña-Martínez, J. E. Calacuayo-Rojas et al.",
    venue: "Electronics (MDPI) · 2020 · 9(10):1629 · DOI 10.3390/electronics9101629",
    tags: ["Journal Article", "Peer-reviewed", "Open Access"],
    links: [
      { label: "Publisher", href: "https://www.mdpi.com/2079-9292/9/10/1629" },
      { label: "DOI", href: "https://doi.org/10.3390/electronics9101629" },
    ],
  },
  {
    title: "Diseño y construcción de un guante traductor de lenguaje de señas a mensajes de ayuda",
    authors: "José Enrique Calacuayo Rojas, Sandra Denisse Martínez Sosa, Abel García Barrientos",
    venue: "Pistas Educativas · 2019 · Vol. 41, No. 134 · pp. 74–83",
    tags: ["Applied Research", "Assistive Tech"],
    links: [
      { label: "Publisher", href: "https://pistaseducativas.celaya.tecnm.mx/index.php/pistas/article/view/2101" },
    ],
  },
];

const AWARDS = [
  { text: '"Premio Potosino de Innovación" (2021) — Airway Medical Technologies', year: "2021" },
  { text: "3rd Place — Instrumentation & Electronics Prize — Optical Communications group (UASLP)", year: "2019" },
];

export default function ResumePage() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "0.5rem" }}>
          <span style={{ color: "var(--green)" }}>$</span> cat resume.md
        </div>
        <h1 style={{ fontSize: "1.4rem", color: "var(--text)", fontWeight: 600, marginBottom: "0.25rem" }}>
          Enrique Calacuayo
        </h1>
        <div style={{ color: "var(--muted)", fontSize: "13px" }}>
          Biomedical Engineer · Electronics · Software · San Luis Potosí, México
        </div>
        <div style={{ color: "var(--muted)", fontSize: "12px", marginTop: "0.25rem" }}>
          <a href="mailto:enriquecalacuayo@gmail.com" style={{ color: "var(--copper)", textDecoration: "none" }}>
            enriquecalacuayo@gmail.com
          </a>
          {" · "}
          <a
            href="https://www.linkedin.com/in/enrique-calacuayo-b4096b139/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--copper)", textDecoration: "none" }}
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Summary */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.5rem" }}># SUMMARY</div>
        <p style={{ color: "var(--text)", fontSize: "13px", lineHeight: 1.85, borderLeft: "2px solid var(--copper)", paddingLeft: "1rem" }}>
          Biomedical Engineering–trained, electronics-focused builder of full-stack hardware/software systems.
          I take ideas from analog/digital schematic → PCB layout → embedded firmware → operational software
          required for real deployments. Strong hands-on experience designing and manufacturing PCBs (Eagle,
          Gerber handling), prototyping through multiple methods (CNC, UV etching, screen printing, in-house
          processes), and firmware for PIC / STM32 / ESP32 platforms. Also experienced building end-to-end
          operational software (inventory, POS, offline-first sync) with a reliability-first mindset.
        </p>
      </div>

      {/* Experience as git log */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "1rem" }}>
          # EXPERIENCE
          <span style={{ marginLeft: "0.5rem", color: "var(--dim)", fontWeight: 400 }}>— $ git log --stat</span>
        </div>

        {EXPERIENCE.map((exp, i) => (
          <div
            key={exp.hash}
            style={{
              position: "relative",
              paddingLeft: "1.5rem",
              marginBottom: "2rem",
              borderLeft: "1px solid var(--border)",
            }}
          >
            <div style={{
              position: "absolute",
              left: "-5px",
              top: "4px",
              width: "9px",
              height: "9px",
              background: i === 0 ? "var(--green)" : "var(--copper)",
              border: "1px solid var(--bg)",
              borderRadius: "1px",
            }} />

            <div style={{ fontSize: "11px", color: "var(--dim)", marginBottom: "0.2rem" }}>
              commit <span style={{ color: "var(--muted)" }}>{exp.hash}</span>
              <span style={{ float: "right", color: "var(--dim)" }}>{exp.period}</span>
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--text)", fontWeight: 600, marginBottom: "0.1rem" }}>
              {exp.role}
            </div>
            <div style={{ fontSize: "12px", color: "var(--copper)", marginBottom: "0.6rem" }}>
              {exp.org}
            </div>
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginBottom: "0.75rem" }}>
              {exp.tags.map((t) => <span key={t} className="badge badge-tag">{t}</span>)}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              {exp.items.map((item, j) => (
                <li key={j} style={{ fontSize: "12.5px", color: "var(--muted)", display: "flex", gap: "0.5rem" }}>
                  <span style={{ color: "var(--dim)", flexShrink: 0 }}>+</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}># SKILLS</div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
        }}>
          {SKILLS.map((s) => (
            <div key={s.section} style={{ background: "var(--bg-card)", padding: "1rem" }}>
              <div style={{ color: "var(--copper)", fontSize: "11px", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
                [{s.section}]
              </div>
              {s.items.map((item) => (
                <div key={item} style={{ color: "var(--muted)", fontSize: "12px", marginBottom: "0.2rem", display: "flex", gap: "0.4rem" }}>
                  <span style={{ color: "var(--dim)" }}>·</span>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Publications */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
          # PUBLICATIONS
          <span style={{ marginLeft: "0.5rem", color: "var(--dim)", fontWeight: 400 }}>— peer-reviewed · selected</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {PUBLICATIONS.map((p) => (
            <div
              key={p.title}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                padding: "1rem 1.1rem",
              }}
            >
              <div style={{ color: "var(--text)", fontWeight: 500, fontSize: "13px", marginBottom: "0.25rem", lineHeight: 1.5 }}>
                {p.title}
              </div>
              <div style={{ color: "var(--muted)", fontSize: "11.5px", marginBottom: "0.25rem" }}>{p.authors}</div>
              <div style={{ color: "var(--copper)", fontSize: "11.5px", marginBottom: "0.5rem" }}>{p.venue}</div>
              <div style={{ display: "flex", gap: "5px", flexWrap: "wrap", marginBottom: "0.5rem" }}>
                {p.tags.map((t) => <span key={t} className="badge badge-tag">{t}</span>)}
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--green)", fontSize: "11.5px", textDecoration: "none" }}
                  >
                    [{l.label} →]
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}># EDUCATION</div>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", padding: "1rem 1.1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.25rem" }}>
            <div style={{ color: "var(--text)", fontWeight: 500, fontSize: "13px" }}>
              Biomedical Engineer
            </div>
            <div style={{ color: "var(--dim)", fontSize: "11.5px" }}>2013 – 2018</div>
          </div>
          <div style={{ color: "var(--copper)", fontSize: "12px", marginBottom: "0.5rem" }}>
            Faculty of Sciences — UASLP (Universidad Autónoma de San Luis Potosí)
          </div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            {[
              "Research and prototyping across Faculty of Sciences and Faculty of Medicine (embedded systems for healthcare).",
              "Teaching roles: basic instrumentation labs and PIC microcontroller workshops (hands-on, project-based).",
            ].map((b, i) => (
              <li key={i} style={{ fontSize: "12.5px", color: "var(--muted)", display: "flex", gap: "0.5rem" }}>
                <span style={{ color: "var(--dim)", flexShrink: 0 }}>+</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Awards */}
      <div>
        <div style={{ fontSize: "11px", color: "var(--dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}># AWARDS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)", border: "1px solid var(--border)" }}>
          {AWARDS.map((a) => (
            <div key={a.year} style={{ background: "var(--bg-card)", padding: "0.7rem 1.1rem", display: "flex", gap: "1rem", alignItems: "baseline" }}>
              <span style={{ color: "var(--gold)", fontSize: "11px", flexShrink: 0 }}>{a.year}</span>
              <span style={{ color: "var(--text)", fontSize: "12.5px" }}>{a.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
