import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell, PhotoPlaceholder } from "@/components/site-chrome";
import { getProject, PROJECTS } from "@/lib/projects-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project: project! };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project not found — Difar Egi Faidzin" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { project } = loaderData;
    const title = `${project.title} — Difar Egi Faidzin`;
    return {
      meta: [
        { title },
        { name: "description", content: project.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: project.tagline },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ProjectNotFound,
  component: ProjectDetail,
});

function ProjectNotFound() {
  return (
    <PageShell>
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <h1 className="font-display text-4xl font-semibold">Project not found</h1>
        <p className="mt-4 text-muted-foreground">
          The project you're looking for isn't listed here.
        </p>
        <Link
          to="/projects"
          className="mt-8 inline-flex rounded-full bg-primary text-primary-foreground px-5 py-2 text-sm"
        >
          Back to all projects
        </Link>
      </div>
    </PageShell>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const other = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <PageShell>
      <article>
        {/* Hero */}
        <header className="relative bg-abyss text-sand overflow-hidden">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 30% 40%, oklch(0.35 0.12 220 / 0.9), transparent 55%), radial-gradient(ellipse at 80% 80%, oklch(0.72 0.18 40 / 0.15), transparent 60%)",
            }}
          />
          <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-24">
            <Link
              to="/projects"
              className="text-xs uppercase tracking-[0.3em] text-sand/60 hover:text-coral transition-colors"
            >
              ← All projects
            </Link>
            <p className="mt-8 text-xs uppercase tracking-[0.3em] text-sand/60">
              {project.category} · {project.year} · {project.location}
            </p>
            <h1 className="mt-6 font-display text-4xl md:text-6xl font-semibold text-sand leading-[1.05]">
              {project.title}
            </h1>
            <p className="mt-6 text-lg text-sand/80 max-w-2xl leading-relaxed">
              {project.tagline}
            </p>
            <p className="mt-6 text-sm text-sand/60">
              <span className="uppercase tracking-widest text-xs text-sand/50">
                Role ·{" "}
              </span>
              {project.role}
            </p>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-12 gap-12">
          <aside className="md:col-span-4 md:sticky md:top-24 self-start space-y-6 text-sm">
            <Meta label="Category" value={project.category} />
            <Meta label="Location" value={project.location} />
            <Meta label="Timeframe" value={project.year} />
            <Meta label="Role" value={project.role} />
          </aside>

          <div className="md:col-span-8 space-y-14">
            <Block title="Overview" body={<p>{project.overview}</p>} />
            <Block
              title="Objectives"
              body={
                <ul className="space-y-2 list-disc pl-5 marker:text-coral">
                  {project.objectives.map((o: string) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              }
            />
            <Block
              title="Methodology"
              body={
                <ul className="space-y-2 list-disc pl-5 marker:text-coral">
                  {project.methodology.map((m: string) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              }
            />
            <Block
              title="Impact"
              body={
                <ul className="space-y-2 list-disc pl-5 marker:text-coral">
                  {project.impact.map((i: string) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              }
            />
            <Block
              title="Lessons Learned"
              body={
                <ul className="space-y-2 list-disc pl-5 marker:text-coral">
                  {project.lessons.map((l: string) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              }
            />
          </div>
        </div>

        {/* Gallery */}
        <section className="bg-secondary/40 border-y border-border">
          <div className="max-w-6xl mx-auto px-6 py-20">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
              <div>
                <p className="uppercase tracking-[0.3em] text-xs text-muted-foreground">
                  Gallery
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold">
                  Field documentation
                </h2>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                Photo slots reserved for real underwater, field and expedition
                imagery.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: project.galleryCount }).map((_, i) => (
                <PhotoPlaceholder
                  key={i}
                  label={`${project.location} · Frame ${i + 1}`}
                  aspect="aspect-square"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Other projects */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="font-display text-3xl font-semibold mb-10">
            Other projects
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {other.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group rounded-2xl border border-border bg-card p-6 hover:border-coral/60 transition-colors"
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {p.category} · {p.year}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold group-hover:text-coral transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {p.tagline}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageShell>
  );
}

function Block({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl md:text-3xl font-semibold">
        {title}
      </h2>
      <div className="mt-4 text-muted-foreground leading-relaxed text-base">
        {body}
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border pb-4">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 font-medium text-foreground">{value}</p>
    </div>
  );
}
