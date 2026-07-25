import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site-chrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Difar Egi Faidzin" },
      {
        name: "description",
        content:
          "Get in touch with Difar Egi Faidzin for marine conservation collaborations, scientific diving engagements, coral reef research and restoration projects.",
      },
      { property: "og:title", content: "Contact — Difar Egi Faidzin" },
      {
        property: "og:description",
        content:
          "Marine conservation collaborations, expeditions and research inquiries welcome.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const CHANNELS = [
  {
    label: "Email",
    value: "difaregifaidzin@gmail.com",
    href: "mailto:difaregifaidzin@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+62 856-5491-4971",
    href: "https://wa.me/6285654914971",
  },
  {
    label: "Phone",
    value: "+62 856-5491-4971",
    href: "tel:+6285654914971",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/difaregifaidzin",
    href: "https://linkedin.com/in/difaregifaidzin",
  },
  { label: "Location", value: "Jakarta, Indonesia", href: null },
  { label: "SSI Diver ID", value: "3638828", href: null },
] as const;

function Contact() {
  return (
    <PageShell>
      <section className="relative bg-abyss text-sand overflow-hidden">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 30%, oklch(0.35 0.13 220 / 0.9), transparent 55%), radial-gradient(ellipse at 80% 80%, oklch(0.72 0.18 40 / 0.2), transparent 60%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <p className="uppercase tracking-[0.3em] text-xs text-sand/60">
              Contact
            </p>
            <h1 className="mt-4 font-display text-5xl md:text-6xl font-semibold text-sand leading-[1.05]">
              Let's talk about<br />
              <span className="text-gradient-sea italic">the ocean.</span>
            </h1>
            <p className="mt-6 max-w-md text-sand/75 leading-relaxed">
              Open to research collaborations, scientific-diving engagements,
              MPA and restoration programs, and interdisciplinary marine work
              across Indonesia and the Coral Triangle.
            </p>
          </div>
          <div className="md:col-span-6 space-y-4">
            {CHANNELS.map((c) => (
              <div
                key={c.label}
                className="border-b border-sand/15 pb-4"
              >
                <p className="text-xs uppercase tracking-widest text-sand/50">
                  {c.label}
                </p>
                {c.href ? (
                  <a
                    href={c.href}
                    className="mt-2 block font-display text-2xl text-sand hover:text-coral transition-colors"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-2 font-display text-2xl">{c.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Research & MPA collaborations",
            body: "Reef monitoring, restoration design, community-based conservation, thesis co-supervision.",
          },
          {
            title: "Scientific diving engagements",
            body: "LIT / PIT / UPT surveys, ADCP deployment, substrate assessment, expedition logistics.",
          },
          {
            title: "Interdisciplinary work",
            body: "Marine engineering, visual communication, education and outreach projects welcome.",
          },
        ].map((b) => (
          <div key={b.title} className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-semibold">{b.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              {b.body}
            </p>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
