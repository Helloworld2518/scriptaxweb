import { useEffect, useState } from "react";
import { audienceNav, mainNav } from "../data/content";
import Button from "./Button";
import SmartLink from "./SmartLink";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled || open ? "header--solid" : ""}`}>
      <div className="container header__bar">
        <SmartLink href="/" className="logo" aria-label="Archipel Tax Advice">
          archipel<span>tax advice</span>
        </SmartLink>
        <nav className="header__nav" aria-label="Main">
          {mainNav.map((l) => <SmartLink key={l.label} href={l.href}>{l.label}</SmartLink>)}
        </nav>
        <div className="header__actions">
          <SmartLink className="header__login" href="/login">Login MyArchipel</SmartLink>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`drawer ${open ? "drawer--open" : ""}`}>
        <div className="drawer__col">
          {audienceNav.map((l) => <SmartLink key={l.label} href={l.href} onClick={close}>{l.label}</SmartLink>)}
        </div>
        <div className="drawer__col drawer__col--small">
          {mainNav.map((l) => <SmartLink key={l.label} href={l.href} onClick={close}>{l.label}</SmartLink>)}
          <SmartLink className="btn btn--light" href="#contact" onClick={close}>Contact us</SmartLink>
        </div>
      </div>
    </header>
  );
}
