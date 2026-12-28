// import ExpertCard from "../components/ExpertCard";
import expert from "../assets/expert.svg";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
export default function Experts() {
  return (
    <>
      <PageHero title="Our experts" crumbs={[{ label: "Our experts" }]} />
      <Section>
        <div>
          <p>
            SCRIPTAX is built on the spirit of collaboration and a multidisciplinary approach to delivering integrated tax and business solutions.
          </p>
          <p>
            Through one team with three distinct perspectives, we combine corporate and tax expertise, transfer pricing and international tax knowledge, and tax dispute mitigation strategies to provide comprehensive, practical, and strategic solutions that support our clients' business objectives.
          </p>
          <p>
            <b>One Team, Three Perspectives.</b>
          </p>
        </div>
        <img src={expert} alt="Our experts" width={1000} />
      </Section>
    </>
  );
}
