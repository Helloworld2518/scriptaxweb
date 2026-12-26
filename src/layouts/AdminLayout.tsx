import { useEffect, useState, type MouseEvent } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import SmartLink from "../components/SmartLink";
import { supabase } from "../supabaseclient";
import logo from "../assets/Logo.svg";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/blog", label: "Blog" },
  { to: "/admin/careers", label: "Career" },
  { to: "/admin/contacts", label: "Contact" },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);

  const handleLogout = async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Gagal keluar dari akun:", error.message);
      alert(error.message);
      return;
    }

    navigate("/login", { replace: true });
  };

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError) {
        console.error("Gagal memverifikasi sesi admin:", authError.message);
      }

      if (!user?.email) {
        if (active) navigate("/login", { replace: true });
        return;
      }

      const { data, error } = await supabase
        .from("users")
        .select("role")
        .eq("email", user.email)
        .maybeSingle();

      if (error) {
        console.error("Gagal memverifikasi peran admin:", error.message);
      }

      if (active && !error && data?.role === "Admin") {
        setAuthorized(true);
      } else if (active) {
        navigate("/", { replace: true });
      }
    };

    void verifyAdmin().finally(() => {
      if (active) setCheckingAccess(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        navigate("/login", { replace: true });
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  if (checkingAccess || !authorized) return null;

  return (
    <div className="admin">
      <aside className="admin__side">
        <SmartLink href="/admin" className="logo" aria-label="Archipel Tax Advice">
          <img src={logo} alt="" className="header__logo" />
        </SmartLink>
        <SmartLink href="/admin" className="logo">Admin Panel</SmartLink>
        <nav>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? "active" : "")}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="admin__foot">
          <SmartLink href="/">View website</SmartLink>
          <SmartLink href="/login" onClick={handleLogout}>Logout</SmartLink>
        </div>
      </aside>
      <main className="admin__main"><Outlet /></main>
    </div>
  );
}
