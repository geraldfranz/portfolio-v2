interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  intro: string;
}

export default function SectionHeader({ eyebrow, title, intro }: SectionHeaderProps) {
  return (
    <header>
      <p className="font-mono text-xs uppercase text-[var(--text-subtle)]">
        {eyebrow}
      </p>
      <h2 className="gradient-text mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl leading-8 text-[var(--text-body)]">{intro}</p>
    </header>
  );
}
