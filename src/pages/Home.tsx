import { useEffect, useState } from "react";
import ArticleCarousel from "../components/ArticleCarousel";
import Button from "../components/Button";
import Hero from "../components/Hero";
import Infografic from "../assets/infographic.svg";
import Jakarta from "../assets/Jakarta.svg";
import Section from "../components/Section";
import ServiceCard from "../components/ServiceCard";
import SmartLink from "../components/SmartLink";
import { loadArticles } from "../data/blog";
import { Article, articles, images, methodItems, offices, services } from "../data/content";
import Insights from "./Insights";
const tiles = [
  { title: "Mail, call or chat with us.", text: "We are happy to help you move forward.", href: "/contact" },
  { title: "Careers at Scriptax", text: "Ready to start yours?", href: "/careers" },
  { title: "Locate our offices", text: offices.map((o) => o.city).join(" · "), href: "/contact" },
];

export default function Home() {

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
      <Hero articles={articles} />

      <Section id="about" title="Who we are">
        <div className="about">
          <div className="about__imgs">
            <img src={Jakarta} alt="Scriptax office" loading="lazy" width={100}/>
          </div>
          <div className="about__text">
            <p className="lead">
              Scriptax is an Indonesian business advisory boutique—clarity for what’s next. As an independent firm, we support founders, investors, management teams and private clients as they build, structure and expand, with a particular affinity for the technology and scale-up ecosystem. We are drawn to the discipline and imagination that define that space, and work closely with the people shaping it.
            </p>
            <p>
              Our work combines commercial strategy, transaction support and tax-risk mitigation, supported by carefully maintained international relationships and, where formal tax or legal work is required, by licensed tax advisers and lawyers. We advise across the corporate arc, from early-stage ventures to listed groups. Alongside this, we advise investors and private clients—including funds, founders and internationally mobile individuals—with an emphasis on continuity, discretion and long-term perspective.
            </p>
            <p>
              We allow our clients to stay focused on what they are building, knowing the foundation is taken care of. Hence our slogan: clarity for what’s next.
            </p>
            <div className="row">
              <Button href="/experts">Meet our team</Button>
              <Button href="/vacancies" variant="outline">Vacancies</Button>
            </div>
          </div>
        </div>
      </Section>

      <Section id="services" title="What can we do for you" subtitle="Strange to say… but do you enjoy tax too?" tone="mist">
        <div className="grid grid--services">
          {services.map((s) => <ServiceCard key={s.title} {...s} />)}
        </div>
      </Section>

      <Section tone="dark">
        <div className="tiles">
          {tiles.map((t) => (
            <SmartLink key={t.title} href={t.href} className="tile">
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </SmartLink>
          ))}
        </div>
      </Section>

      <Section id="method" title="Our method" subtitle="Examples of how our focus group can support you:">
        <div className="method">
          <div>
            <ul className="ticks">{methodItems.map((m) => <li key={m}>{m}</li>)}</ul>
            <p>We’re always looking for a challenge. Don’t hesitate to ask for the possibilities we can offer you.</p>
            <Button href="/contact">Ask for the possibilities</Button>
          </div>
          <img src={Infografic} alt="Our method infographic" loading="lazy" />
        </div>
      </Section>

      <Section id="articles" title="Latest articles" subtitle="Stay tuned and read the latest tax articles" tone="mist">
        <ArticleCarousel items={articles} />
        <div className="center"><Button href="/insights" variant="outline">All articles</Button></div>
      </Section>
    </>
  );
}
