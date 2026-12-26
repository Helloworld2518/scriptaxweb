import { useEffect, useState } from "react";
import ArticleCard from "../components/ArticleCard";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import type { Article } from "../data/content";
import { blogColumns, toArticle, type BlogRecord } from "../data/blog";
import { supabase } from "../supabaseclient";

export default function Insights() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadArticles = async () => {
      const { data, error: queryError } = await supabase
        .from("blog")
        .select(blogColumns)
        .order("date_posting", { ascending: false });

      if (!active) return;
      if (queryError) {
        console.error("Gagal memuat artikel:", queryError.message);
        setError(queryError.message);
      } else {
        setArticles(((data ?? []) as BlogRecord[]).map(toArticle));
      }
      setLoading(false);
    };

    void loadArticles();
    return () => { active = false; };
  }, []);

  return (
    <>
      <PageHero title="Insights" crumbs={[{ label: "Insights" }]} />
      <Section>
        {loading && <p role="status">Loading articles...</p>}
        {error && <p className="err" role="alert">Unable to load articles: {error}</p>}
        {!loading && !error && articles.length === 0 && <p>No articles have been published yet.</p>}
        {!loading && !error && articles.length > 0 && (
          <div className="grid grid--articles">
            {articles.map((article) => <ArticleCard key={article.slug} {...article} />)}
          </div>
        )}
      </Section>
    </>
  );
}
