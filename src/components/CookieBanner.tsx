import { useState } from "react";

const KEY = "ata-cookie-ok";

export default function CookieBanner() {
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
  });
  if (hidden) return null;

  const accept = () => {
    try { localStorage.setItem(KEY, "1"); } catch { /* abaikan */ }
    setHidden(true);
  };

  return (
    <div className="cookie" role="dialog" aria-label="Cookies">
      <p>
        We use cookies to ensure that we give you the best experience on our website. If you continue to use this
        site we will assume that you are happy with it. <a href="#">Privacy policy</a>
      </p>
      <button className="btn btn--light" onClick={accept}>Ok</button>
    </div>
  );
}
