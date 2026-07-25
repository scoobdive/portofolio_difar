import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/research", label: "Research" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/75 border-b border-border/60">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display font-semibold tracking-tight text-lg">
          Difar<span className="text-coral">.</span>
          <span className="ml-2 hidden sm:inline text-xs font-sans font-normal uppercase tracking-[0.25em] text-muted-foreground">
            Marine Conservation
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-foreground" }}
              className="hover:text-foreground transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition"
        >
          Get in touch
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-abyss text-sand/70 border-t border-sand/10">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl text-sand">Difar Egi Faidzin</p>
          <p className="mt-2 text-sm text-sand/60">
            Marine Conservation Practitioner · Scientific Diver · Coral Reef Researcher
          </p>
        </div>
        <div className="text-sm space-y-2">
          <p className="uppercase tracking-widest text-xs text-sand/50">Contact</p>
          <a
            className="block hover:text-coral transition-colors"
            href="mailto:difaregifaidzin@gmail.com"
          >
            difaregifaidzin@gmail.com
          </a>
          <a
            className="block hover:text-coral transition-colors"
            href="https://linkedin.com/in/difaregifaidzin"
          >
            linkedin.com/in/difaregifaidzin
          </a>
          <p className="text-sand/50">Jakarta, Indonesia</p>
        </div>
        <div className="text-sm space-y-2">
          <p className="uppercase tracking-widest text-xs text-sand/50">Site</p>
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="block hover:text-coral transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-sand/10">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap justify-between text-xs text-sand/50">
          <span>© 2026 Difar Egi Faidzin</span>
          <span>SSI Open Water Diver · SSI ID 3638828</span>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

/**
 * Elegant photo placeholder with subtle gradient + caption chip.
 * Used until real field photography is dropped in.
 */
export function PhotoPlaceholder({
  label,
  aspect = "aspect-[4/3]",
  className = "",
}: {
  label: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border ${aspect} ${className}`}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.35 0.09 235) 0%, oklch(0.22 0.07 245) 55%, oklch(0.16 0.05 250) 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-30 mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 30%, oklch(0.8 0.15 200 / 0.4), transparent 55%), radial-gradient(circle at 75% 70%, oklch(0.72 0.18 40 / 0.25), transparent 60%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sand/10 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-sand/80 border border-sand/15">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          Photo placeholder
        </span>
        <p className="font-display text-xl text-sand/95 leading-tight">{label}</p>
      </div>
    </div>
  );
}
