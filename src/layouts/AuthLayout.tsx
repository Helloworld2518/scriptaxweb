import type { ReactNode } from "react";
import SmartLink from "../components/SmartLink";
import logo from "../assets/Logo.svg";

const features = [
  { title: "Secure & Compliant", text: "Enterprise-grade security protocols", icon: "M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" },
  { title: "Fast & Efficient", text: "Save up to 40% on tax preparation time", icon: "M13 2L4 14h7l-1 8 9-12h-7z" },
];

interface Props { title: string; subtitle: string; children: ReactNode }

export default function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <div className="auth">
      <aside className="auth__side">
        <SmartLink href="/" className="logo" aria-label="Archipel Tax Advice">
          <img src={logo} alt="" className="header__logo" />
        </SmartLink>
        <div>
          <h1>Clear answers, practical next steps.</h1>
          <p>Scriptax brings legal and tax thinking together, so you get one coherent view instead of two separate opinions. We agree on scope and fees upfront and deliver advice you can act on.</p>
          <ul>
            {features.map((f) => (
              <li key={f.title}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d={f.icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                <div><strong>{f.title}</strong><span>{f.text}</span></div>
              </li>
            ))}
          </ul>
        </div>
        <small>{new Date().getFullYear()} © Scriptax</small>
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
