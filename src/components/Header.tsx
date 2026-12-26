import { useEffect, useState } from "react";
import { audienceNav, mainNav } from "../data/content";
import SmartLink from "./SmartLink";
import logo from "../assets/Logo.svg";
import { supabase } from "../supabaseclient";
import type { User } from "@supabase/supabase-js";

function getDisplayName(user: User) {
  const metadataName = user.user_metadata.full_name ?? user.user_metadata.name;
  return typeof metadataName === "string" && metadataName.trim()
    ? metadataName.trim()
    : user.email?.split("@")[0] ?? "Visitor";
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAccountOpen(false);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Gagal keluar dari akun:", error.message);
      alert(error.message);
    }
  };

  const displayName = user ? getDisplayName(user) : "";

  return (
    <header className={`header ${scrolled || open ? "header--solid" : ""}`}>
      <div className="container header__bar">
        <SmartLink href="/" className="logo" aria-label="Archipel Tax Advice">
          <img src={logo} alt="" className="header__logo" />
        </SmartLink>
        <nav className="header__nav" aria-label="Main">
          {mainNav.map((l) => <SmartLink key={l.label} href={l.href}>{l.label}</SmartLink>)}
        </nav>
        <div className="header__actions">
          {user ? (
            <div className="account-menu">
              <button
                className="account-menu__avatar"
                type="button"
                aria-label={`Account menu for ${displayName}`}
                aria-expanded={accountOpen}
                onClick={() => setAccountOpen((isOpen) => !isOpen)}
              >
                {displayName.charAt(0).toUpperCase()}
              </button>
              {accountOpen && (
                <div className="account-menu__dropdown">
                  <button type="button" onClick={() => void logout()}>Log out</button>
                </div>
              )}
            </div>
          ) : (
            <SmartLink className="header__login" href="/login">Login</SmartLink>
          )}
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
