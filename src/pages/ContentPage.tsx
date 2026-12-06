import Button from "../components/Button";
import ClientLogos from "../components/ClientLogos";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import type { StaticPage } from "../data/content";

/** Halaman teks generik: about-us, our-method, clients, careers, vacancies, privacy, terms. */
export default function ContentPage({ page }: { page: StaticPage }) {
  return (
    <>
      <PageHero title={page.title} crumbs={[{ label: page.title }]} />
      <Section>
        <div className="prose">
          <p className="lead">{page.intro}</p>
          {page.sections.map((s) => (
            <div key={s.heading}><h2>{s.heading}</h2><p>{s.text}</p></div>
          ))}
          {page.list && <ul className="ticks">{page.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          {page.showClients && <ClientLogos count={18} seed="clients" />}
          <Button href="#contact">Get in touch</Button>
        </div>
      </Section>
    </>
  );
}
