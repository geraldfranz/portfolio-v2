import { MoveUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SectionLabel from "@/components/SectionLabel";
import { education, internship } from "@/data/experience";
import { profile } from "@/data/profile";

function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-3xl scroll-mt-20 border-t border-[var(--card-border)] py-16">
      <SectionHeader
        eyebrow="Experience"
        title={internship.role}
        intro={`${internship.company}, ${internship.location} · ${internship.period} · ${internship.hours}`}
      />

      {internship.systems.map((system, index) => (
        <div key={system.name} className="mt-14">
          <SectionLabel>
            {String(index + 1).padStart(2, "0")} — {system.name.toLowerCase()}
          </SectionLabel>
          <ul className="mt-4 border-t border-[var(--card-border)]">
            {system.tasks.map((task) => (
              <li
                key={task}
                className="border-b border-[var(--card-border)] py-4 text-sm leading-7 text-[var(--text-body)]"
              >
                {task}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="mt-14">
        <SectionLabel>03 — education</SectionLabel>
        <div className="mt-4 border-t border-[var(--card-border)]">
          {education.map((item) => (
            <div key={item.degree} className="border-b border-[var(--card-border)] py-4">
              <div className="flex items-baseline justify-between gap-4">
                <h4 className="text-sm font-medium">{item.degree}</h4>
                <span className="shrink-0 font-mono text-xs text-[var(--text-faint)]">
                  {item.year}
                </span>
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{item.school}</p>
            </div>
          ))}
        </div>
      </div>

      <a
        href={profile.journeyBlog}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
      >
        read the full story on my journey blog <MoveUpRight size={11} />
      </a>
    </section>
  );
}

export default ExperienceSection;
