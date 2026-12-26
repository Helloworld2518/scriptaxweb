import type { ReactNode } from "react";

export default function AdminCard({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="acard">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}
