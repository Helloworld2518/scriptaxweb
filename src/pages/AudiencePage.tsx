import { useEffect, useState } from "react";
import ArticleCarousel from "../components/ArticleCarousel";
import Button from "../components/Button";
import ClientLogos from "../components/ClientLogos";
import ExpertCard from "../components/ExpertCard";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import Testimonial from "../components/Testimonial";
import { Article, articles, experts, type Audience } from "../data/content";
import { loadArticles } from "../data/blog";


export default function AudiencePage({ audience: a }: { audience: Audience }) {
  const team = experts.filter((e) => a.expertSlugs.includes(e.slug));
  const [articles, setArticles] = useState<Article[]>([]);
  
    useEffect(() => {
      let active = true;
  
      loadArticles()
        .then((data) => {
          if (active) setArticles(data);
        })
        .catch((err) => console.error("Gagal memuat artikel:", err));
  
      return () => {
        active = false;
      };
    }, []);
  return (
    <>
      <PageHero eyebrow="What can we do for" title={a.title} crumbs={[{ label: a.title }]} />

      <Section>
        <div className="about">
          <img className="rounded" src={a.image} alt={a.title} loading="lazy" />
          <div className="about__text">
            {a.intro.map((p, i) => <p key={i} className={i === 0 ? "lead" : undefined}>{p}</p>)}
            <Button href="#experts">Our experts for {a.title}</Button>
          </div>
        </div>
      </Section>

      <Section tone="mist"><ClientLogos count={a.clientCount} seed={a.path} /></Section>

      <Section id="experts" title="Experts" subtitle="Examples of how our focus group can support you:">
        <div className="method">
          <ul className="ticks">{a.focus.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="experts">{team.map((e) => <ExpertCard key={e.slug} {...e} />)}</div>
        </div>
      </Section>

      <Section tone="mist" title="Our method" subtitle="Examples of how our focus group can support you:">
        <div className="method">
          <div>
            <ul className="ticks">{a.method.map((m) => <li key={m}>{m}</li>)}</ul>
            <p>We’re always looking for a challenge. Don’t hesitate to ask for the possibilities we can offer you.</p>
            <Button href="/contact">Ask for the possibilities</Button>
          </div>
          <img className="rounded" src={a.infographic} alt="Method infographic" loading="lazy" />
        </div>
        <Testimonial {...a.quote} />
      </Section>

      <Section id="articles" title="Latest articles" subtitle="Stay tuned and read the latest tax articles" tone="mist">
              <ArticleCarousel items={articles} />
              <div className="center"><Button href="/insights" variant="outline">All articles</Button></div>
            </Section>
    </>
  );
}
