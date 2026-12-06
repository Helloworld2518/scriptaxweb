import ArticleCard from "../components/ArticleCard";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { articles } from "../data/content";

export default function Insights() {
  return (
    <>
      <PageHero title="Insights" crumbs={[{ label: "Insights" }]} />
      <Section>
        <div className="grid grid--articles">
          {articles.map((a) => <ArticleCard key={a.slug} {...a} />)}
        </div>
      </Section>
    </>
  );
}
