import { useEffect, useRef, useState } from "react";
import {
  FaUser,
  FaGraduationCap,
  FaCode,
  FaPython,
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowRight,
  FaFileAlt,
  FaJava,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiReacthookform,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiPostgresql,
  SiTypescript,
  SiNextdotjs,
  SiRedux,
  SiFirebase,
  SiFigma,
  SiDocker,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  MdOutlineListAlt,
  MdLightMode,
  MdDarkMode,
  MdApi,
} from "react-icons/md";
import { RiConnectorLine } from "react-icons/ri";

import profile from "./data/profile.json";
import education from "./data/education.json";
import projects from "./data/projects.json";
import skills from "./data/skills.json";

/* ------------------------------------------------------------------ */
/* Icon registry: JSON files refer to icons by these keys.             */
/* To use a new icon, import it above and add one line here.           */
/* ------------------------------------------------------------------ */
const icons = {
  // sections
  user: FaUser,
  graduation: FaGraduationCap,
  projects: MdOutlineListAlt,
  code: FaCode,
  connect: RiConnectorLine,
  // contact
  email: FaEnvelope,
  phone: FaPhoneAlt,
  linkedin: FaLinkedin,
  github: FaGithub,
  // skills
  python: FaPython,
  javascript: FaJs,
  react: FaReact,
  reacthookform: SiReacthookform,
  tailwind: SiTailwindcss,
  html: FaHtml5,
  css: FaCss3Alt,
  node: FaNodeJs,
  express: SiExpress,
  api: MdApi,
  mongodb: SiMongodb,
  mysql: SiMysql,
  git: FaGitAlt,
  postman: SiPostman,
  vscode: VscVscode,
  // extras you can use in skills.json
  java: FaJava,
  postgresql: SiPostgresql,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  redux: SiRedux,
  firebase: SiFirebase,
  figma: SiFigma,
  docker: SiDocker,
};

function Icon({ name, ...props }) {
  const Component = icons[name] ?? FaCode; // unknown key falls back to a generic icon
  return <Component {...props} />;
}

// Fixed page structure (not data-driven). Only the content inside each
// section comes from the JSON files in ./data.
const sections = [
  { id: "intro", label: "Intro", icon: "user", image: "/images/developer_activity.svg" },
  { id: "education", label: "Education", icon: "graduation", image: "/images/education.svg" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "skills", label: "Skills", icon: "code", image: "/images/skills.svg" },
  { id: "connect", label: "Let's Connect", short: "Connect", icon: "connect", image: "/images/email.svg" },
];

const navLinks = sections.map((s) => ({ ...s, href: `#${s.id}` }));
const isExternal = (href) => /^https?:\/\//.test(href);

// Adds the animation class when the element scrolls into view (only once)
function Reveal({ children, direction = "up", delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`reveal reveal-${direction} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <Reveal direction="up">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">
        {children}
      </h2>
      <div className="mt-3 h-1.5 w-16 rounded-full bg-accent" />
    </Reveal>
  );
}

/* ------------------------------ Sections ------------------------------ */

function Intro({ section }) {
  return (
    <div className="flex flex-col items-center gap-8 md:flex-row">
      <Reveal direction="left" className="flex flex-col items-center">
        <img
          src={profile.avatar}
          alt={profile.name}
          decoding="async"
          className="aspect-square w-48 rounded-full object-cover md:w-72"
        />
        <h1 className="font-name mt-3 text-4xl font-bold md:text-6xl">{profile.name}</h1>
      </Reveal>

      <Reveal direction="up" delay={150} className="md:px-6">
        <p className="text-accent">
          {profile.location} · {profile.role}
        </p>
        <p className="mt-4 text-xl text-muted">{profile.headline}</p>

        {profile.bio?.map((paragraph, i) => (
          <p key={i} className="mt-6 max-w-2xl">
            {paragraph}
          </p>
        ))}

        <div className="mt-8 flex gap-3 md:gap-4">
          {profile.primaryButton && (
            <a
              href={profile.primaryButton.href}
              className="group flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-accent px-4 py-3 text-on-accent transition hover:opacity-90 md:flex-none md:px-5"
            >
              {profile.primaryButton.label}
              <FaArrowRight
                aria-hidden="true"
                className="transition group-hover:translate-x-1"
              />
            </a>
          )}
          {profile.resume?.url && (
            <a
              href={profile.resume.url}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border px-4 py-3 transition hover:border-accent hover:text-accent md:flex-none md:px-5"
            >
              <FaFileAlt aria-hidden="true" />
              {profile.resume.label}
            </a>
          )}
        </div>
      </Reveal>

      {/* Illustration: only on very wide screens so the row doesn't get cramped */}
      {section.image && (
        <Reveal
          direction="right"
          delay={300}
          className="hidden w-full max-w-xs shrink-0 xl:block"
        >
          <img src={section.image} alt="" className="h-auto w-full object-contain" />
        </Reveal>
      )}
    </div>
  );
}

function Education({ section }) {
  return (
    <>
      <SectionTitle>{section.label}</SectionTitle>

      <div className="mt-8 flex flex-col items-center gap-10 md:flex-row">
        {section.image && (
          <Reveal direction="left" className="w-full max-w-xs shrink-0 md:w-1/3">
            <img
              src={section.image}
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </Reveal>
        )}

        <div className="flex w-full flex-col gap-5">
          {education.map((item, i) => (
            <Reveal key={item.institution} direction="up" delay={i * 150}>
              <div className="flex flex-col gap-2 rounded-2xl border border-border bg-bg-2 p-6">
                <p className="text-xl font-semibold">{item.institution}</p>
                <p className="text-muted">{item.degree}</p>
                <div className="mt-2 flex flex-wrap justify-between gap-2">
                  {item.score && (
                    <p>
                      {item.score.label}: {item.score.value}
                    </p>
                  )}
                  <p className="text-muted">{item.period}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}

function Projects({ section }) {
  return (
    <>
      <SectionTitle>{section.label}</SectionTitle>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} direction="up" delay={i * 150} className="h-full">
            <article className="h-full rounded-2xl border border-border bg-bg-2 p-5 transition hover:-translate-y-1 hover:border-accent">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="text-muted">{p.subtitle}</p>
              <p className="mt-3">{p.description}</p>

              {p.tech?.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded border border-border px-2 py-0.5">
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {p.links?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-4">
                  {p.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}

function Skills({ section }) {
  return (
    <>
      <SectionTitle>{section.label}</SectionTitle>

      <div className="mt-8 flex flex-col items-center gap-10 md:flex-row-reverse">
        <Reveal direction="up" className="w-full md:w-2/3">
          <ul className="grid grid-cols-3 gap-3 md:flex md:flex-wrap md:gap-4">
            {skills.map(({ name, icon, color }) => (
              <li
                key={name}
                tabIndex={0}
                aria-label={name}
                className="group relative flex h-24 w-full flex-col items-center justify-center gap-2 rounded-xl border border-border bg-bg-2 text-4xl transition hover:-translate-y-1 hover:border-accent focus-visible:border-accent focus-visible:outline-none md:h-16 md:w-16 md:gap-0"
              >
                <Icon name={icon} style={color ? { color } : undefined} aria-hidden="true" />

                {/* Mobile: no hover, so the name is always visible */}
                <span className="px-1 text-center text-xs leading-tight text-muted md:hidden">
                  {name}
                </span>

                {/* Desktop: name appears on hover or keyboard focus */}
                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-text px-2 py-1 text-sm text-bg opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
                >
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {section.image && (
          <Reveal direction="left" className="w-full max-w-xs shrink-0 md:w-1/3">
            <img
              src={section.image}
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </Reveal>
        )}
      </div>
    </>
  );
}

function Connect({ section }) {
  return (
    <>
      <SectionTitle>{section.label}</SectionTitle>

      <div className="mt-8 flex flex-col items-center justify-evenly gap-10 md:flex-row">
        <Reveal direction="up">
          <p className="max-w-xl text-muted">{profile.connectIntro}</p>

          <ul className="mt-5 grid grid-cols-2 gap-3 md:flex md:flex-wrap">
            {profile.contacts.map((c) => (
              <li
                key={c.label}
                className={c.iconOnlyMobile ? "" : "col-span-2 md:col-span-1"}
              >
                <a
                  href={c.href}
                  aria-label={c.label}
                  {...(isExternal(c.href)
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 transition hover:border-accent hover:text-accent md:justify-start md:py-2"
                >
                  <Icon
                    name={c.icon}
                    aria-hidden="true"
                    className={c.iconOnlyMobile ? "text-2xl md:text-base" : ""}
                  />
                  {/* Icon-only on mobile when iconOnlyMobile is set in profile.json */}
                  <span className={c.iconOnlyMobile ? "hidden md:inline" : ""}>
                    {c.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {section.image && (
          <Reveal direction="right" className="w-full max-w-xs shrink-0 md:w-1/3">
            <img
              src={section.image}
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </Reveal>
        )}
      </div>
    </>
  );
}

// Maps each fixed section id to the component that renders it.
const sectionComponents = {
  intro: Intro,
  education: Education,
  projects: Projects,
  skills: Skills,
  connect: Connect,
};

/* -------------------------------- App --------------------------------- */

function App() {
  const [active, setActive] = useState(navLinks[0].href);
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggleTheme = () => {
    const next = document.documentElement.classList.toggle("dark");
    setIsDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // storage not available, ignore
    }
  };

  // Tab title, description and icon come from profile.json
  useEffect(() => {
    document.title = profile.siteTitle || `${profile.name} | ${profile.role}`;

    if (profile.siteDescription) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = profile.siteDescription;
    }

    if (profile.favicon) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement("link");
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = profile.favicon;
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atBottom) {
        setActive(navLinks[navLinks.length - 1].href);
        return;
      }

      let current = navLinks[0].href;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= 120) current = link.href;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Top navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-bg">
        <div className="flex items-center justify-between px-6 py-4">
          <a href="#intro" className="font-name text-2xl font-bold md:text-4xl">
            {profile.name}
          </a>

          {/* Desktop links only. On mobile the bottom pill is used instead. */}
          <ul className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className={`flex items-center gap-1.5 border-b-2 pb-1 transition hover:border-accent hover:text-accent ${
                    active === link.href
                      ? "border-accent text-accent"
                      : "border-transparent"
                  }`}
                >
                  <Icon name={link.icon} />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="rounded-lg border border-border p-2 text-xl transition hover:cursor-pointer hover:border-accent hover:text-accent"
          >
            {isDark ? <MdLightMode /> : <MdDarkMode />}
          </button>
        </div>
      </nav>

      {/* Mobile bottom navigation (floating pill) */}
      <nav
        aria-label="Section navigation"
        className="fixed inset-x-4 z-50 md:hidden"
        style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <ul className="mx-auto flex max-w-md items-center justify-between rounded-full border border-border bg-bg p-1.5 shadow-lg shadow-black/20">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.id} className="flex-1">
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex flex-col items-center gap-0.5 rounded-full px-1 py-1.5 text-[11px] leading-tight transition ${
                    isActive ? "bg-bg-2 text-accent" : "text-muted"
                  }`}
                >
                  <span className="text-lg">
                    <Icon name={link.icon} />
                  </span>
                  <span className={isActive ? "font-semibold" : ""}>
                    {link.short ?? link.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <main className="flex flex-col items-center justify-center px-6 py-6 md:px-10">
        {sections.map((section, index) => {
          const Section = sectionComponents[section.id];
          return (
            <div key={section.id} className="flex w-full flex-col items-center">
              {index > 0 && <hr className="w-[90%] border-border" />}
              <section
                id={section.id}
                className="w-full scroll-mt-20 px-5 py-10"
              >
                <Section section={section} />
              </section>
            </div>
          );
        })}
      </main>

      <footer className="border-t border-border pt-6 pb-28 text-center text-muted md:pb-6">
        {profile.footer}
      </footer>
    </div>
  );
}

export default App;