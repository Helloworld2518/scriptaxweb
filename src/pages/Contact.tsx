import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { company, offices } from "../data/content";

export default function Contact() {
  return (
    <>
      <PageHero title="Contact" crumbs={[{ label: "Contact" }]} />
      <Section tone="mist" title="Locate our offices" subtitle={`${company.phone} · ${company.email}`}>
        <div className="grid grid--services">
          {offices.map((o) => (
            <div key={o.city} className="tile tile--card">
              <h3>{o.city}</h3>
              <p>{o.address}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
