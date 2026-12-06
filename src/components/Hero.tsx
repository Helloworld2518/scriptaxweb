import { articles } from "../data/content";
import Button from "./Button";
import SmartLink from "./SmartLink";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <h1>
            We help Multinationals, Scale-Ups, Corporates, Individuals &amp; Family Business
            <span className="hero__big">move forward</span>
          </h1>
          <p className="hero__lead">
            Quality tax advice and fast-moving services. We build clear deliverables and projects that help you
            progress. Our portal makes it transparent and manages the rest.
          </p>
          <div className="row">
            <Button href="#services">How can we help you?</Button>
            <Button href="/about-us" variant="outline">About Archipel Tax Advice</Button>
          </div>
        </div>

        <aside className="hero__insights">
          <h2>Insights</h2>
          <ul>
            {articles.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <small>{a.date}</small>
                <SmartLink href={a.href}>{a.title}</SmartLink>
              </li>
            ))}
          </ul>
          <SmartLink className="link" href="/insights">View all insights</SmartLink>
        </aside>
      </div>
    </section>
  );
}
