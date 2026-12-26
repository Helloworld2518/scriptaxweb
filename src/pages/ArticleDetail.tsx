import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ArticleCarousel from "../components/ArticleCarousel";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import type { Article } from "../data/content";
import { blogColumns, toArticle, type BlogRecord } from "../data/blog";
import { supabase } from "../supabaseclient";
import { sanitizeRichText } from "../utils/sanitizeRichText";
import NotFound from "./NotFound";

export default function ArticleDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState<BlogRecord | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setArticle(null);
    setRelatedArticles([]);

    const loadArticle = async () => {
      const { data, error: queryError } = await supabase
        .from("blog")
        .select(blogColumns)
        .eq("blog_slug", slug ?? "")
        .maybeSingle();

      if (!active) return;
      if (queryError) {
        console.error("Gagal memuat isi artikel:", queryError.message);
        setError(queryError.message);
        setLoading(false);
        return;
      }
      if (!data) {
        setLoading(false);
        return;
      }

      const record = data as BlogRecord;
      setArticle(record);

      const { data: related, error: relatedError } = await supabase
        .from("blog")
        .select(blogColumns)
        .neq("blog_slug", record.blog_slug)
        .order("date_posting", { ascending: false })
        .limit(6);

      if (!active) return;
      if (relatedError) {
        console.error("Gagal memuat artikel terkait:", relatedError.message);
      } else {
        setRelatedArticles(((related ?? []) as BlogRecord[]).map(toArticle));
      }
      setLoading(false);
    };

    void loadArticle();
    return () => { active = false; };
  }, [slug]);

  if (loading) {
    return (
      <>
        <PageHero title="Insights" crumbs={[{ label: "Insights" }]} />
        <Section><p role="status">Loading article...</p></Section>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHero title="Insights" crumbs={[{ label: "Insights" }]} />
        <Section><p className="err" role="alert">Unable to load article: {error}</p></Section>
      </>
    );
  }

  if (!article) return <NotFound />;

  return (
    <>
      <PageHero title={article.title} crumbs={[{ label: "Insights", href: "/insights" }, { label: "Article" }]} />
      <Section>
        <article className="prose">
          <small>{toArticle(article).date}</small>
          {article.image && <img className="rounded" src={article.image} alt={article.title} />}
          <div dangerouslySetInnerHTML={{ __html: sanitizeRichText(article.contain ?? "") }} />
        </article>
      </Section>
      {relatedArticles.length > 0 && (
        <Section tone="mist" title="More articles">
          <ArticleCarousel items={relatedArticles} />
        </Section>
      )}
    </>
  );
}
