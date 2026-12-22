const tokens = [
  { name: "background", hex: "#F6F4EF", swatch: "bg-background" },
  { name: "surface", hex: "#FFFDF8", swatch: "bg-surface" },
  { name: "foreground", hex: "#16150F", swatch: "bg-foreground" },
  { name: "accent", hex: "#1F5F4A", swatch: "bg-accent" },
  { name: "signal", hex: "#E8632C", swatch: "bg-signal" },
  { name: "muted", hex: "#6F6A5D", swatch: "bg-muted" },
];

const stats = [
  { label: "Active MCP servers", value: "3" },
  { label: "Golden starter shell", value: "1" },
  { label: "Config guessing", value: "0" },
];

const moduleTree = [
  "app/",
  "├─ page.tsx        # golden shell",
  "├─ globals.css     # design tokens",
  "├─ components/     # stitched UI",
  "└─ api/            # route handlers",
];

const workflow = [
  {
    step: "01",
    title: "/hack",
    text: "Describe the idea and rubric. Get 3 repo-backed paths and pick one.",
  },
  {
    step: "02",
    title: "stitcher",
    text: "Grafts only the modules that matter into app/ and records notices.",
  },
  {
    step: "03",
    title: "Verify",
    text: "Typecheck, build, codegraph, secret scan, then agent-browser QA.",
  },
  {
    step: "04",
    title: "Ship",
    text: "Deploy to Vercel with env tokens and run one live check.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <header className="flex items-center justify-between border-b border-border py-5">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md bg-foreground font-mono text-[11px] font-semibold tracking-[0.14em] text-background">
              HF
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Hackathon Factory
            </span>
          </a>
          <nav className="flex items-center gap-5 text-sm text-muted">
            <a className="hidden transition-colors hover:text-foreground sm:inline" href="#system">
              System
            </a>
            <a className="hidden transition-colors hover:text-foreground sm:inline" href="#workflow">
              Workflow
            </a>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em]">
              Starter · v1
            </span>
          </nav>
        </header>

        <main id="top">
          <section className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <span className="size-2 rounded-full bg-signal" />
                Golden starter · Codespaces ready
              </p>
              <h1 className="mt-5 max-w-3xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Build the demo.
                <br />
                Skip the boilerplate.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
                One clean Next.js and Tailwind shell for every module you stitch
                in. Research repos, graft the useful parts, verify in a real
                browser, and deploy to Vercel in one flow.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#workflow"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  See the workflow
                  <ArrowIcon />
                </a>
                <a
                  href="#system"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                >
                  Starter map
                </a>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    At a glance
                  </span>
                  <span className="size-2 rounded-full bg-signal" />
                </div>
                <dl className="mt-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-baseline justify-between border-b border-border/70 py-3 last:border-0"
                    >
                      <dt className="text-sm text-muted">{stat.label}</dt>
                      <dd className="font-mono text-2xl font-semibold tabular-nums">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 rounded-xl border border-border bg-background p-4 font-mono text-xs leading-6">
                  <p className="text-muted"># build the starter</p>
                  <p>npm --prefix app run build</p>
                </div>
              </div>
            </aside>
          </section>

          <section id="system" className="grid gap-4 pb-14 md:grid-cols-6">
            <article className="rounded-2xl border border-border bg-surface p-6 md:col-span-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold tracking-tight">
                  One design system
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  Tailwind tokens
                </span>
              </div>
              <p className="mt-2 max-w-lg text-sm leading-6 text-muted">
                Stitched modules read the same palette, border, and type tokens
                from <code className="font-mono text-xs text-foreground">globals.css</code>. Swap the values once and the whole app follows.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {tokens.map((token) => (
                  <li
                    key={token.name}
                    className="rounded-xl border border-border bg-background p-3"
                  >
                    <span
                      className={`block h-10 w-full rounded-md border border-border ${token.swatch}`}
                    />
                    <span className="mt-2 block font-mono text-[11px] text-foreground">
                      {token.name}
                    </span>
                    <span className="block font-mono text-[11px] text-muted">
                      {token.hex}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-foreground p-6 text-background md:col-span-2">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold tracking-tight">
                  Drop modules in app/
                </h2>
              </div>
              <p className="mt-2 text-sm leading-6 text-background/70">
                Graft only what the chosen path needs. No full-repo vendoring.
              </p>
              <pre className="mt-6 overflow-x-auto rounded-xl border border-background/15 bg-background/5 p-4 font-mono text-[11px] leading-6 text-background/90">
                {moduleTree.join("\n")}
              </pre>
            </article>
          </section>

          <section id="workflow" className="pb-20">
            <div className="flex items-end justify-between gap-4 border-t border-border pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  The loop
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Research. Stitch. Verify. Ship.
                </h2>
              </div>
              <span className="hidden rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted sm:inline">
                45-step budget
              </span>
            </div>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((item) => (
                <li
                  key={item.step}
                  className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-signal">
                      {item.step}
                    </span>
                    <span className="size-1.5 rounded-full bg-border transition-colors group-hover:bg-accent" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <footer className="flex flex-col gap-3 border-t border-border py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-mono text-foreground">hackathon-factory</span>
            {" · "}Next.js 16 · Tailwind CSS 4 · OpenCode 2
          </p>
          <p>
            Credits and licenses live in{" "}
            <span className="font-mono text-foreground">
              THIRD_PARTY_NOTICES.md
            </span>
            .
          </p>
        </footer>
      </div>
    </div>
  );
}
