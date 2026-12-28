import type { ReactNode } from 'react';

interface SectionProps {
  index: number;
  slug: string;
  children: ReactNode;
}

/** Numbered row with a terminal-style label, e.g. "01 / sobre-mí". */
export function Section({ index, slug, children }: SectionProps) {
  const number = String(index).padStart(2, '0');
  const headingId = `section-${slug}`;

  return (
    <section className="row" aria-labelledby={headingId}>
      <h2 id={headingId}>
        <span className="row__index">{number}</span> / {slug}
      </h2>
      <div>{children}</div>
    </section>
  );
}
