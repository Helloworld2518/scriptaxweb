import { useParams } from "react-router-dom";
import Button from "../components/Button";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { experts } from "../data/content";
import NotFound from "./NotFound";

export default function ExpertDetail() {
  const { slug } = useParams();
  const e = experts.find((x) => x.slug === slug);
  if (!e) return <NotFound />;

  return (
    <>
      <PageHero title={e.name} crumbs={[{ label: "Our experts", href: "/experts" }, { label: e.name }]} />
      <Section>
        <div className="about">
          <img className="rounded" src={e.image} alt={e.name} />
          <div className="about__text">
            <p className="lead">{e.role}{e.founder && " | Founder"}</p>
            <p>{e.bio}</p>
            <Button href="#contact">Contact {e.name.split(" ")[0]}</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
