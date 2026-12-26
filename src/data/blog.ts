import type { Article } from "./content";
import type { Post } from "./admin";
import { supabase } from "../supabaseclient";

export interface BlogRecord {
  blog_slug: string;
  title: string;
  contain: string;
  image: string | null;
  date_posting: string;
}

export const blogColumns = "blog_slug, title, contain, image, date_posting";

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function toPost(record: BlogRecord): Post {
  return {
    id: record.blog_slug,
    slug: record.blog_slug,
    title: record.title,
    body: record.contain ?? "",
    image: record.image ?? "",
    date: record.date_posting,
  };
}

export function toArticle(record: BlogRecord): Article {
  return {
    slug: record.blog_slug,
    title: record.title,
    date: formatDate(record.date_posting),
    image: record.image ?? "",
    href: `/insights/${encodeURIComponent(record.blog_slug)}`,
  };
}
export async function loadArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("blog")
    .select(blogColumns)
    .order("date_posting", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as BlogRecord[]).map(toArticle);
}