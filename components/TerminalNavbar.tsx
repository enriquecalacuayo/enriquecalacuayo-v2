"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "~" },
  { href: "/projects", label: "projects/" },
  { href: "/resume", label: "resume.md" },
  { href: "/coffee", label: "coffee/" },
];

export default function TerminalNavbar() {
  const pathname = usePathname();
  return (
    <header
      style={{
        borderBottom: "1px solid var(--border)",
        background: "rgba(8,13,8,0.92)",
        backdropFilter: "blur(8px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "48px",
        }}
      >
        {/* Logo / name */}
        <Link
          href="/"
          style={{
            color: "var(--text)",
            textDecoration: "none",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "0.01em",
          }}
        >
          Enrique Calacuayo
        </Link>

        {/* Nav links as ls output */}
        <nav
          style={{
            display: "flex",
            gap: "1.5rem",
            fontSize: "12px",
            alignItems: "center",
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                color: pathname === l.href ? "var(--green)" : "var(--muted)",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
