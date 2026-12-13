import { lazy, Suspense, type ReactNode } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Briefcase,
  Code2,
  GraduationCap,
  Monitor,
  MoveUpRight,
} from "lucide-react";
import me from "@/assets/me.webp";
import SectionLabel from "@/components/SectionLabel";
import { profile } from "@/data/profile";
import { competencies, skillGroups } from "@/data/skills";
import type { Theme } from "@/lib/theme";

const HalftoneReveal = lazy(() => import("@/components/ui/halftone-reveal"));

const affiliations = [
  { name: "AISAT - Dasmariñas", note: "BS Computer Science" },
  { name: "OPSOLUTIONS PH, Inc.", note: "Software Engineer Intern" },
  { name: "NAVIRA", note: "Capstone project" },
];

const stats = [
  { value: "503.5", label: "OJT hours" },
  { value: "6", label: "Projects" },
  { value: "2027", label: "Expected grad" },
];

const linkClass =
  "inline-flex items-center gap-1 transition hover:text-[var(--text-primary)]";

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex items-center gap-1 rounded-md border border-[var(--card-border)] bg-[image:var(--card-gradient)] px-1.5 py-px align-middle text-[0.8em] font-medium leading-none text-[var(--text-primary)]">
      {icon}
      {children}
    </span>
  );
}

function AboutPage() {
  const theme = useOutletContext<Theme>();
  const isDark = theme === "dark";

  return (
    <div className="mx-auto max-w-3xl pb-10">
      <section className="flex flex-col gap-8 sm:flex-row sm:items-center">
        <div
          role="img"
          aria-label={`Portrait of ${profile.name}`}
          className="aspect-[4/5] w-52 shrink-0 overflow-hidden sm:w-64"
        >
          <Suspense
            fallback={
              <div className="h-full w-full animate-pulse bg-gradient-to-b from-foreground/10 to-transparent" />
            }
          >
            <HalftoneReveal
              src={me}
              transparent
              fit="cover"
              mode="mono"
              shape="dot"
              cellSize={4}
              inkColor={isDark ? "#f5f5f5" : "#050505"}
              paperColor={isDark ? "#050505" : "#f5f5f5"}
              invert={false}
              revealRadius={120}
              softness={0.6}
              linger={1.2}
              clickBurst={false}
              className="touch-pan-y"
            />
          </Suspense>
        </div>

        <div>
          <h1 className="gradient-text text-4xl font-semibold tracking-tight sm:text-5xl">
            Franz Berja
          </h1>
          <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
            Open to Software Engineer and Frontend / Full-Stack roles
          </p>

          <p className="mt-5 leading-8 text-[var(--text-body)]">
            I'm a{" "}
            <Chip icon={<GraduationCap size={12} />}>Computer Science</Chip>{" "}
            student who completed a{" "}
            <Chip icon={<Briefcase size={12} />}>software engineer</Chip>{" "}
            internship, building features for a task management system and an HR
            &amp; payroll system with{" "}
            <Chip icon={<Code2 size={12} />}>React</Chip> and Tailwind CSS.
          </p>
          <p className="mt-3 leading-8 text-[var(--text-body)]">
            I work on API integration, form validation and{" "}
            <Chip icon={<Monitor size={12} />}>responsive design</Chip>, and I'm
            looking to keep growing within a development team.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 font-mono text-xs text-[var(--text-muted)]">
            <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
              github <MoveUpRight size={11} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
              linkedin <MoveUpRight size={11} />
            </a>
            <a href={profile.resume} download={profile.resumeFileName} className={linkClass}>
              resume <MoveUpRight size={11} />
            </a>
            <Link to="/contact" className={linkClass}>
              contact <MoveUpRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-14 overflow-hidden rounded-xl border border-[var(--card-border)] bg-[image:var(--card-gradient)]">
        <div className="grid grid-cols-1 divide-y divide-[var(--card-border)] border-b border-[var(--card-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {affiliations.map((item) => (
            <div key={item.name} className="p-4">
              <p className="text-sm font-medium">{item.name}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                {item.note}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 divide-x divide-[var(--card-border)]">
          {stats.map((stat) => (
            <div key={stat.label} className="p-4">
              <p className="text-2xl font-medium">{stat.value}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionLabel>01 — skills</SectionLabel>
        <div className="mt-4 border-t border-[var(--card-border)]">
          {skillGroups.map((group) => (
            <div key={group.name} className="border-b border-[var(--card-border)] py-4">
              <h3 className="text-sm font-medium">{group.name}</h3>
              <p className="mt-1 text-sm leading-7 text-[var(--text-muted)]">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionLabel>02 — core competencies</SectionLabel>
        <p className="mt-4 border-t border-[var(--card-border)] pt-4 text-sm leading-7 text-[var(--text-muted)]">
          {competencies.join(" · ")}
        </p>
      </section>
    </div>
  );
}

export default AboutPage;
