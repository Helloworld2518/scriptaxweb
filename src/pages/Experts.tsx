import ExpertCard from "../components/ExpertCard";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { experts } from "../data/content";

export default function Experts() {
  return (
    <>
      <PageHero title="Our experts" crumbs={[{ label: "Our experts" }]} />
      <Section>
        <div className="experts experts--wide">
          {experts.map((e) => <ExpertCard key={e.slug} {...e} />)}
        </div>
      </Section>
    </>
  );
}
