import ArticleCarousel from "../components/ArticleCarousel";
import Button from "../components/Button";
import Hero from "../components/Hero";
import Section from "../components/Section";
import ServiceCard from "../components/ServiceCard";
import SmartLink from "../components/SmartLink";
import { articles, images, methodItems, offices, services } from "../data/content";

const tiles = [
  { title: "Mail, call or chat with us.", text: "We are happy to help you move forward.", href: "/contact" },
  { title: "Careers at Archipel Tax Advice", text: "Ready to start yours?", href: "/careers" },
  { title: "Locate our offices", text: offices.map((o) => o.city).join(" · "), href: "/contact" },
];

export default function Home() {
  return (
    <>
      <Hero />

      <Section id="about" title="Who we are">
        <div className="about">
          <div className="about__imgs">
            <img src={images.office} alt="Archipel The Hague office" loading="lazy" />
            <img src={images.team} alt="Archipel team" loading="lazy" />
          </div>
          <div className="about__text">
            <p className="lead">
              Your boutique tax firm. Mixing industry best practices and resourceful experts with current day
              technologies, to arrive at better insights faster and find the advancement in your tax functions.
            </p>
            <p>
              We are driven professionals because we simply enjoy tax law. Taxes are meant to serve the greater good,
              and can offer guidance and support to building something great. But legislation is complex and obscure,
              which is why results can sometimes be just the opposite.
            </p>
            <p>
              We help you prevent such unwanted effects and oversee your obligations. Most importantly, we help you
              seize the opportunities that tax law offers. That’s how we want to help you move forward.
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
          <img src={images.method} alt="Our method infographic" loading="lazy" />
        </div>
      </Section>

      <Section id="articles" title="Latest articles" subtitle="Stay tuned and read the latest tax articles" tone="mist">
        <ArticleCarousel items={articles} />
        <div className="center"><Button href="/insights" variant="outline">All articles</Button></div>
      </Section>
    </>
  );
}
