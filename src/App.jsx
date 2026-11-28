import { useEffect, useState } from "react";

/* ---------- Edit these placeholders ---------- */
const PHOTO = ""; // e.g. "/me.jpg" (put the file in /public). Empty shows a placeholder.
const EMAIL = "your.email@example.com";
const GITHUB = "https://github.com/your-username";
const LINKEDIN = "https://www.linkedin.com/in/your-username";
const RESUME = "#";

/* ---------- Content ---------- */
const NAV = [
  { label: "Home", href: "#home", ids: ["home"] },
  { label: "About", href: "#about", ids: ["about"] },
  { label: "Projects", href: "#projects", ids: ["vams", "relay", "orpheus"] },
  { label: "Skills", href: "#skills", ids: ["skills"] },
  { label: "Contact", href: "#contact", ids: ["contact"] },
];

const TREE = [
  { id: "home", name: "README.md" },
  { folder: "about", files: [{ id: "about", name: "Johann.md" }] },
  {
    folder: "projects",
    files: [
      { id: "vams", name: "VAMS.js" },
      { id: "relay", name: "Relay.jsx" },
      { id: "orpheus", name: "Orpheus.jsx" },
    ],
  },
  { folder: "skills", files: [{ id: "skills", name: "tech-stack.json" }] },
  { folder: "contact", files: [{ id: "contact", name: "contact.me" }] },
];

const FACTS = [
  ["role", "Student developer"],
  ["thesis", "V.A.M.S."],
  ["builds_with", "React, Tailwind"],
  ["studies", "Cryptology, cybersecurity"],
];

const PROJECTS = [
  {
    id: "vams",
    file: "VAMS.js",
    kind: "Thesis",
    name: "V.A.M.S.",
    text: "A web-based interactive learning tool for introductory 2D computer graphics. Students work with the concepts directly instead of only reading about them.",
    tags: ["Web", "2D graphics", "Education"],
  },
  {
    id: "relay",
    file: "Relay.jsx",
    kind: "Web app",
    name: "Relay",
    text: "A real-time messaging web app with a hub page and a sidebar layout for moving between conversations.",
    tags: ["React", "Tailwind CSS", "Real-time"],
  },
  {
    id: "orpheus",
    file: "Orpheus.jsx",
    kind: "Portfolio piece",
    name: "Orpheus",
    text: "A store website for a fictional musical instrument shop, built to practice product pages, layout and responsive design.",
    tags: ["React", "Tailwind CSS", "E-commerce UI"],
  },
];

const SKILLS = {
  building: ["React", "Tailwind CSS", "JavaScript", "HTML & CSS"],
  studying: ["Discrete mathematics", "Number theory", "Cryptology", "Cybersecurity"],
};

/* ---------- Icons ---------- */
const PATHS = {
  file: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  chevron: "m6 9 6 6 6-6",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  external: "M7 17 17 7 M8 7h9v9",
  mail: "M4 6h16v12H4z M4 6l8 7 8-7",
  panel: "M4 5h16v14H4z M9 5v14",
};

function Icon({ name, className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

function GithubIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ---------- Scroll tracking ---------- */
const SECTION_IDS = ["home", "about", "vams", "relay", "orpheus", "skills", "contact"];

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

/* ---------- Layout pieces ---------- */
function NavLinks({ active, className, linkClass }) {
  return (
    <nav aria-label="Main" className={className}>
      {NAV.map((n) => {
        const on = n.ids.includes(active);
        return (
          <a
            key={n.href}
            href={n.href}
            className={`${linkClass} border-b-2 text-[15px] font-medium ${
              on ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"
            }`}
          >
            {n.label}
          </a>
        );
      })}
    </nav>
  );
}

function TopBar({ active }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between gap-4 px-4">
        <a href="#home" className="flex items-center gap-3 font-mono font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-accent/40 bg-accent/15 text-xs text-accent">
            J
          </span>
          <span>
            johann<span className="text-accent">.dev</span>
          </span>
        </a>
        <NavLinks active={active} className="hidden h-full gap-8 md:flex" linkClass="flex items-center" />
        <div className="flex items-center gap-4">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted hover:text-fg">
            <GithubIcon />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted hover:text-fg">
            <LinkedInIcon />
          </a>
          <a
            href={RESUME}
            className="hidden items-center gap-2 rounded-md border border-line bg-surface px-4 py-2 text-sm font-medium text-muted hover:text-fg sm:flex"
          >
            <Icon name="file" />
            View Resume
          </a>
        </div>
      </div>
      <NavLinks
        active={active}
        className="flex gap-6 overflow-x-auto border-t border-line px-4 md:hidden"
        linkClass="flex shrink-0 items-center py-2.5"
      />
    </header>
  );
}

function FileLink({ id, name, active }) {
  const on = active === id;
  return (
    <a
      href={`#${id}`}
      className={`flex items-center gap-2.5 rounded-md border-l-2 px-3 py-2 font-mono text-sm ${
        on ? "border-accent bg-accent/15 text-fg" : "border-transparent text-muted hover:bg-surface hover:text-fg"
      }`}
    >
      <Icon name="file" className="h-4 w-4 shrink-0" />
      {name}
    </a>
  );
}

function Sidebar({ active }) {
  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem-2rem)] shrink-0 lg:flex">
      <div className="flex w-15 flex-col items-center justify-between border-r border-line bg-panel py-5">
        <span className="text-fg">
          <Icon name="panel" className="h-6 w-6" />
        </span>
        <div className="flex flex-col items-center gap-5 text-muted">
          <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-fg">
            <GithubIcon className="h-6 w-6" />
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-fg">
            <LinkedInIcon className="h-6 w-6" />
          </a>
        </div>
      </div>
      <div className="w-65 overflow-y-auto border-r border-line bg-panel px-3 py-5">
        <p className="px-2 font-mono text-xs tracking-[0.2em] text-muted">EXPLORER</p>
        <p className="mt-5 flex items-center gap-2 px-2 font-mono text-xs tracking-[0.15em] text-muted">
          <Icon name="chevron" className="h-3.5 w-3.5" />
          PORTFOLIO
        </p>
        <ul className="mt-2 space-y-0.5">
          {TREE.map((item) =>
            item.folder ? (
              <li key={item.folder} className="pt-1">
                <p className="flex items-center gap-2 px-3 py-1.5 font-mono text-sm text-muted">
                  <Icon name="chevron" className="h-3.5 w-3.5" />
                  <Icon name="folder" className="h-4 w-4" />
                  {item.folder}
                  <span className="text-dim">/</span>
                </p>
                <ul className="space-y-0.5 pl-5">
                  {item.files.map((f) => (
                    <li key={f.id}>
                      <FileLink {...f} active={active} />
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.id}>
                <FileLink {...item} active={active} />
              </li>
            )
          )}
        </ul>
      </div>
    </aside>
  );
}

function StatusBar() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-20 flex h-8 items-center justify-between gap-4 border-t border-line bg-panel px-4 font-mono text-xs text-muted">
      <span className="truncate">React · Tailwind · Student Developer</span>
      <span className="flex shrink-0 items-center gap-2">
        Open to opportunities
        <span className="h-2 w-2 rounded-full bg-ok" />
      </span>
    </footer>
  );
}

function Label({ n, title, path }) {
  return (
    <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em]">
      <span className="text-accent">{n}</span>
      <span className="mx-2 text-dim">/</span>
      <span className="text-muted">{title}</span>
      <span className="ml-3 text-dim">{path}</span>
    </p>
  );
}

const sectionClass = "scroll-mt-20 border-b border-line/60 py-14 md:py-20";

/* ---------- Sections ---------- */
function Avatar() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-md border border-line bg-surface">
      {PHOTO ? (
        <img src={PHOTO} alt="Johann" className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(129,140,248,0.35),transparent_60%)]">
          <span className="font-display text-9xl text-accent/70">J</span>
        </div>
      )}
      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-line bg-bg/90 px-3 py-1.5 font-mono text-[11px] tracking-[0.15em] text-fg">
        {PHOTO ? "JOHANN" : "ADD YOUR PHOTO"}
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="scroll-mt-20 border-b border-line/60 py-14 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <Label n="01" title="Introduction" path="~/README.md" />
          <h1 className="font-display text-[clamp(2.8rem,7vw,4.6rem)] font-semibold leading-[1.05] tracking-tight">
            Hi, I’m Johann.
          </h1>
          <p className="mt-6 text-2xl leading-snug md:text-[1.7rem]">
            Student developer building <span className="font-semibold text-accent">web apps</span> and
            learning tools.
          </p>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            I like taking an idea from a rough concept to something that works: figuring out how the
            pieces connect, building the interface, and testing until it holds up. My thesis, V.A.M.S.,
            is an interactive tool for learning 2D computer graphics.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-semibold text-bg hover:opacity-90"
            >
              Explore Projects
              <Icon name="arrow" />
            </a>
            <a
              href={RESUME}
              className="flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-3 font-medium text-muted hover:text-fg"
            >
              <Icon name="file" />
              View Resume
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-muted">
            <a href={GITHUB} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-fg">
              <GithubIcon className="h-5 w-5" /> GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-fg">
              <LinkedInIcon className="h-5 w-5" /> LinkedIn
            </a>
          </div>
          <div className="mt-8 flex max-w-120 items-start gap-3 border-t border-line pt-6">
            <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-ok" />
            <div>
              <p className="font-medium">Open to opportunities</p>
              <p className="text-muted">Add your availability here.</p>
            </div>
          </div>
        </div>
        <Avatar />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={sectionClass}>
      <Label n="02" title="About" path="~/about/Johann.md" />
      <div className="grid gap-10 md:grid-cols-2">
        <div className="min-w-0">
          <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight">
            Learning by building.
          </h2>
          <p className="mt-5 text-muted">
            I like turning hard ideas into things people can click through and understand. My thesis,
            V.A.M.S., is an interactive web tool that teaches introductory 2D computer graphics.
          </p>
          <p className="mt-4 text-muted">
            Outside of school I build full sites with React and Tailwind, from a real-time messaging app
            to a store front for a made-up music shop.
          </p>
        </div>
        <dl className="min-w-0 divide-y divide-line self-start rounded-lg border border-line bg-surface font-mono text-sm">
          {FACTS.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 px-5 py-3.5">
              <dt className="text-dim">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className={sectionClass}>
      <Label n="03" title="Projects" path="~/projects/" />
      <div className="grid gap-6">
        {PROJECTS.map((p) => (
          <article
            key={p.id}
            id={p.id}
            className="scroll-mt-24 overflow-hidden rounded-lg border border-line bg-surface"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line bg-panel px-4 py-2.5 font-mono text-xs text-muted">
              <span className="flex items-center gap-2">
                <Icon name="file" className="h-3.5 w-3.5" />
                {p.file}
              </span>
              <span className="text-dim">{p.kind}</span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-3 max-w-[60ch] text-muted">{p.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-sm border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
                <a href="#" className="flex items-center gap-1.5 text-accent hover:underline">
                  Live demo <Icon name="external" className="h-3.5 w-3.5" />
                </a>
                <a href="#" className="flex items-center gap-1.5 text-muted hover:text-fg">
                  Source <Icon name="external" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const groups = Object.entries(SKILLS);
  return (
    <section id="skills" className={sectionClass}>
      <Label n="04" title="Skills" path="~/skills/tech-stack.json" />
      <pre className="overflow-x-auto rounded-lg border border-line bg-surface p-6 font-mono text-sm leading-7">
        <code>
          <span className="text-muted">{"{"}</span>
          {"\n"}
          {groups.map(([key, items], i) => (
            <span key={key}>
              {"  "}
              <span className="text-accent">{`"${key}"`}</span>
              <span className="text-muted">{": ["}</span>
              {"\n"}
              {items.map((s, j) => (
                <span key={s}>
                  {"    "}
                  <span className="text-ok">{`"${s}"`}</span>
                  <span className="text-muted">{j < items.length - 1 ? "," : ""}</span>
                  {"\n"}
                </span>
              ))}
              {"  "}
              <span className="text-muted">{i < groups.length - 1 ? "]," : "]"}</span>
              {"\n"}
            </span>
          ))}
          <span className="text-muted">{"}"}</span>
        </code>
      </pre>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Email copied.");
    } catch {
      setStatus("Couldn't copy automatically. Select the address and copy it.");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-14 md:py-20">
      <Label n="05" title="Contact" path="~/contact/contact.me" />
      <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight">Let’s talk.</h2>
      <div className="mt-6 grid max-w-140 gap-5 rounded-lg border border-line bg-surface p-6">
        <p className="text-muted">Have a project, an internship, or a question? Send me an email.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Icon name="mail" className="h-5 w-5 text-accent" />
          <code className="select-all break-all font-mono text-[15px]">{EMAIL}</code>
          <button
            type="button"
            onClick={copy}
            className="rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium text-muted hover:text-fg"
          >
            Copy email
          </button>
        </div>
        <p role="status" className="min-h-[1.4em] text-sm text-accent">
          {status}
        </p>
        <div className="flex flex-wrap gap-6 border-t border-line pt-5 text-muted">
          <a href={GITHUB} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-fg">
            <GithubIcon /> GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-fg">
            <LinkedInIcon /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const active = useActiveSection();
  return (
    <div className="min-h-screen bg-bg pb-8 font-body text-fg">
      <TopBar active={active} />
      <div className="flex">
        <Sidebar active={active} />
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-250 border-x border-line/60 px-6 md:px-12">
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Contact />
          </div>
        </main>
      </div>
      <StatusBar />
    </div>
  );
}
