import { useParams } from "react-router-dom";
import ArticleCarousel from "../components/ArticleCarousel";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { articles } from "../data/content";
import NotFound from "./NotFound";

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return <NotFound />;

  return (
    <>
      <PageHero title={article.title} crumbs={[{ label: "Insights", href: "/insights" }, { label: "Article" }]} />
      <Section>
        <article className="prose">
          <small>{article.date}</small>
          <img className="rounded" src={article.image} alt={article.title} />
          {/* TODO: ganti dengan isi artikel dari database Anda */}
          <p>This is placeholder article content. Replace it with the body of the article from your own data source.</p>
          <p>Each article can contain headings, paragraphs, lists and images. Style them in the .prose class.</p>
        </article>
      </Section>
      <Section tone="mist" title="More articles">
        <ArticleCarousel items={articles.filter((a) => a.slug !== slug)} />
      </Section>
    </>
  );
}
