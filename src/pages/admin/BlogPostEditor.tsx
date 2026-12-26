import { useState, type FormEvent } from "react";
import { Link, useNavigate, useOutletContext, useParams } from "react-router-dom";
import AdminCard from "../../components/admin/AdminCard";
import ImageField from "../../components/admin/ImageField";
import RichTextEditor from "../../components/admin/RichTextEditor";
import Button from "../../components/Button";
import Field from "../../components/Field";
import type { Post } from "../../data/admin";
import { supabase } from "../../supabaseclient";
import type { BlogContext } from "./Blog";

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
type PostInput = Omit<Post, "id" | "date">;

function PostForm({ initial, onSubmit }: { initial?: Post; onSubmit: (data: PostInput) => Promise<boolean> }) {
  const [values, setValues] = useState({
    title: initial?.title ?? "",
    slug: initial?.slug ?? "",
    image: initial?.image ?? "",
    body: initial?.body ?? "",
  });
  const [slugTouched, setSlugTouched] = useState(!!initial);
  const [slugError, setSlugError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const change = (name: string, value: string) => {
    if (name === "slug") {
      setSlugTouched(true);
      setSlugError("");
    }
    setValues((current) => ({
      ...current,
      [name]: value,
      ...(name === "title" && !slugTouched ? { slug: slugify(value) } : {}),
    }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const slug = values.slug.trim();
    if (!values.title.trim() || !slug || !values.body.replace(/<[^>]*>/g, "").trim()) return;

    setSubmitting(true);
    setSlugError("");
    const slugQuery = supabase.from("blog").select("blog_slug").eq("blog_slug", slug);
    const { data: existing, error } = initial
      ? await slugQuery.neq("blog_slug", initial.slug).maybeSingle()
      : await slugQuery.maybeSingle();

    if (error) {
      console.error("Gagal memverifikasi slug blog:", error.message);
      setSlugError(`Gagal memverifikasi slug: ${error.message}`);
      setSubmitting(false);
      return;
    }
    if (existing) {
      setSlugError("Slug ini sudah digunakan. Silakan pilih slug lain.");
      setSubmitting(false);
      return;
    }

    const saved = await onSubmit({ ...values, slug });
    setSubmitting(false);
    if (!saved) return;
  };

  return (
    <form className="form" onSubmit={(event) => void submit(event)}>
      <Field name="title" label="Title" required value={values.title} onChange={change} />
      <Field name="slug" label="Slug" required value={values.slug} onChange={change} error={slugError} />
      <ImageField label="Image" value={values.image} onChange={(url) => change("image", url)} />
      <label className="field">
        <span>Blog content *</span>
        <RichTextEditor value={values.body} onChange={(body) => change("body", body)} />
      </label>
      <div className="row">
        <button className="btn btn--solid" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : initial ? "Update blog" : "Add blog"}
        </button>
        <Link className="btn btn--outline" to="/admin/blog">Cancel</Link>
      </div>
    </form>
  );
}

export default function BlogPostEditor() {
  const { slug } = useParams();
  const { items, loading, error, save } = useOutletContext<BlogContext>();
  const navigate = useNavigate();
  const initial = slug ? items.find((post) => post.slug === slug) : undefined;

  if (loading) {
    return <p role="status">Loading blog post...</p>;
  }

  if (slug && !initial) {
    return (
      <>
        <h1>Blog not found</h1>
        {error && <p className="err" role="alert">{error}</p>}
        <Link className="btn btn--outline" to="/admin/blog">Back to blogs</Link>
      </>
    );
  }

  const submit = async (data: PostInput) => {
    const saved = await save(initial?.slug ?? null, data);
    if (saved) navigate("/admin/blog");
    return saved;
  };

  return (
    <>
      <h1>{initial ? "Edit blog" : "Add blog"}</h1>
      {error && <p className="err" role="alert">{error}</p>}
      <AdminCard title={initial ? "Edit post" : "New post"}>
        <PostForm key={initial?.slug ?? "new"} initial={initial} onSubmit={submit} />
      </AdminCard>
    </>
  );
}
