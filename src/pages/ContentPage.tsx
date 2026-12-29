import { useEffect, useState } from "react";
import Button from "../components/Button";
import ClientLogos from "../components/ClientLogos";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import type { StaticPage } from "../data/content";
import { supabase } from "../supabaseclient";


interface Career {
  career_id: number;
  job_name: string;
  city: string;
}

/** Halaman teks generik: about-us, our-method, clients, careers, vacancies, privacy, terms. */
export default function ContentPage({ page }: { page: StaticPage }) {
  const [careers, setCareers] = useState<Career[]>([]);
  const [careersLoading, setCareersLoading] = useState(false);
  const [careersError, setCareersError] = useState("");

  useEffect(() => {
    if (!page.showCareers) return;

    let active = true;
    setCareersLoading(true);
    setCareersError("");

    const loadCareers = async () => {
      const { data, error } = await supabase
        .from("career")
        .select("career_id, job_name, city")
        .order("career_id", { ascending: false });

      if (!active) return;
      if (error) {
        console.error("Gagal memuat lowongan:", error.message);
        setCareersError(error.message);
      } else {
        setCareers(data ?? []);
        setCareersError("");
      }
      setCareersLoading(false);
    };

    void loadCareers();
    return () => { active = false; };
  }, [page.showCareers]);

  return (
    <>
      <PageHero title={page.title} crumbs={[{ label: page.title }]} />
      <Section>
        <div className="prose">
          <p className="lead">{page.intro}</p>
          
          {page.sections.map((s) => (
            <div key={s.heading}><h2>{s.heading}</h2><p>{s.text}</p></div>
          ))}
          {page.image && (
            <img
              className="page-content-image"
              src={page.image}
              alt={page.title}
            />
          )}
          {page.list && <ul className="ticks">{page.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          {page.showCareers && (
            <section aria-labelledby="open-positions-title">
              <h2 id="open-positions-title">Open positions</h2>
              {careersLoading && <p role="status">Loading open positions...</p>}
              {careersError && <p className="err" role="alert">Unable to load open positions: {careersError}</p>}
              {!careersLoading && !careersError && careers.length === 0 && <p>There are no open positions at the moment.</p>}
              {!careersLoading && !careersError && careers.length > 0 && (
                <ul className="ticks">
                  {careers.map((career) => <li key={career.career_id}>{career.job_name} – {career.city}</li>)}
                </ul>
              )}
            </section>
          )}
          {page.showClients && <ClientLogos count={18} seed="clients" />}
          <Button href="#contact">Get in touch</Button>
        </div>
      </Section>
    </>
  );
}
