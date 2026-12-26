import { company, images, offices } from "../data/content";
import NewsletterForm from "./NewsletterForm";
import SmartLink from "./SmartLink";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3>Locations</h3>
          {offices.map((o) => (
            <p key={o.city}><strong>{o.city}</strong><br />{o.address}</p>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <p>{company.name}<br />{company.phone}<br /><a href={`mailto:${company.email}`}>{company.email}</a></p>
          {/* <p className="footer__social">
            {company.socials.map((s) => <SmartLink key={s.label} href={s.href}>{s.label}</SmartLink>)}
          </p> */}
          <h3>We were awarded:</h3>
          <img src={images.award} alt="Award" loading="lazy" />
        </div>
        <div>
          <h3>We are an Independent Alliance Member of:</h3>
          <img src={images.alliance} alt="Alliance" loading="lazy" />
        </div>
        <div>
          <h3>Newsletter</h3>
          <NewsletterForm />
        </div>
      </div>
      <div className="container footer__legal">
        <span>2026 © {company.name}</span>
        <nav>{company.legal.map((l) => <SmartLink key={l.label} href={l.href}>{l.label}</SmartLink>)}</nav>
      </div>
    </footer>
  );
}
