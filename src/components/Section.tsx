import type { ReactNode } from "react";

interface Props {
  id?: string;
  title?: string;
  subtitle?: ReactNode;
  tone?: "light" | "mist" | "dark";
  children: ReactNode;
}

export default function Section({ id, title, subtitle, tone = "light", children }: Props) {
  return (
    <section id={id} className={`section section--${tone}`}>
      <div className="container">
        {(title || subtitle) && (
          <header className="section__head">
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
