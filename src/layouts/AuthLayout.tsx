import type { ReactNode } from "react";
import SmartLink from "../components/SmartLink";

const features = [
  { title: "Secure & Compliant", text: "Enterprise-grade security protocols", icon: "M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" },
  { title: "Fast & Efficient", text: "Save up to 40% on tax preparation time", icon: "M13 2L4 14h7l-1 8 9-12h-7z" },
];

interface Props { title: string; subtitle: string; children: ReactNode }

export default function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <div className="auth">
      <aside className="auth__side">
        <SmartLink href="/" className="logo">archipel<span>tax advice</span></SmartLink>
        <div>
          <h1>Quality tax advice and fast-moving services.</h1>
          <p>We build clear deliverables and projects that help you progress. Our portal makes it transparent and manages the rest.</p>
          <ul>
            {features.map((f) => (
              <li key={f.title}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={f.icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                <div><strong>{f.title}</strong><span>{f.text}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <small>2026 © Archipel Tax Advice</small>
      </aside>
      <main className="auth__main">
        <div className="auth__card">
          <h2>{title}</h2>
          <p className="auth__sub">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
