import { useCallback, useEffect, useState } from "react";
import { useNavigate, useOutletContext, Outlet } from "react-router-dom";
import AdminCard from "../../components/admin/AdminCard";
import DataTable from "../../components/admin/DataTable";
import Button from "../../components/Button";
import type { Post } from "../../data/admin";
import { blogColumns, toPost } from "../../data/blog";
import { supabase } from "../../supabaseclient";

export interface BlogContext {
  items: Post[];
  loading: boolean;
  error: string;
  save: (currentSlug: string | null, data: Omit<Post, "id" | "date">) => Promise<boolean>;
  remove: (slug: string) => Promise<void>;
}

export default function Blog() {
  const [items, setItems] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    const { data, error: queryError } = await supabase
      .from("blog")
      .select(blogColumns)
      .order("date_posting", { ascending: false });

    if (queryError) {
      console.error("Gagal memuat blog:", queryError.message);
      setError(`Gagal memuat blog: ${queryError.message}`);
    } else {
      setItems((data ?? []).map(toPost));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  const save = async (currentSlug: string | null, data: Omit<Post, "id" | "date">) => {
    setError("");
    const blogData = {
      blog_slug: data.slug,
      title: data.title,
      contain: data.body,
      image: data.image,
    };

    if (currentSlug !== null) {
      const { data: updated, error: updateError } = await supabase
        .from("blog")
        .update(blogData)
        .eq("blog_slug", currentSlug)
        .select(blogColumns)
        .single();

      if (updateError) {
        console.error("Gagal mengubah blog:", updateError.message);
        setError(`Gagal mengubah blog: ${updateError.message}`);
        return false;
      }

      const post = toPost(updated);
      setItems((posts) => posts.map((item) => item.slug === currentSlug ? post : item));
      return true;
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError) {
      console.error("Gagal memverifikasi admin:", authError.message);
      setError(`Gagal memverifikasi admin: ${authError.message}`);
      return false;
    }
    if (!user?.email) {
      setError("Sesi admin tidak ditemukan. Silakan login kembali.");
      return false;
    }

    const { data: admin, error: adminError } = await supabase
      .from("users")
      .select("id_user")
      .eq("email", user.email)
      .single();

    if (adminError) {
      console.error("Gagal mengambil id_admin:", adminError.message);
      setError(`Gagal mengambil id_admin: ${adminError.message}`);
      return false;
    }
    if (admin?.id_user == null) {
      setError("id_admin tidak ditemukan untuk akun ini.");
      return false;
    }

    const now = new Date();
    const postingDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    const { data: inserted, error: insertError } = await supabase
      .from("blog")
      .insert({
        ...blogData,
        id_user: admin.id_user,
        date_posting: postingDate,
      })
      .select(blogColumns)
      .single();

    if (insertError) {
      console.error("Gagal menambahkan blog:", insertError.message);
      setError(`Gagal menambahkan blog: ${insertError.message}`);
      return false;
    }

    setItems((posts) => [toPost(inserted), ...posts]);
    return true;
  };

  const remove = async (slug: string) => {
    if (!window.confirm("Delete this blog post?")) return;

    const { error: deleteError } = await supabase
      .from("blog")
      .delete()
      .eq("blog_slug", slug);

    if (deleteError) {
      console.error("Gagal menghapus blog:", deleteError.message);
      setError(`Gagal menghapus blog: ${deleteError.message}`);
      return;
    }

    setItems((posts) => posts.filter((post) => post.slug !== slug));
    setError("");
  };

  return <Outlet context={{ items, loading, error, save, remove } satisfies BlogContext} />;
}

export function BlogList() {
  const { items, loading, error, remove } = useOutletContext<BlogContext>();
  const navigate = useNavigate();

  return (
    <>
      <h1>Blog</h1>
      <div className="admin-page__actions">
        <Button href="/admin/blog/new">Add blog</Button>
      </div>
      <AdminCard title="All posts">
        {error && <p className="err" role="alert">{error}</p>}
        {loading ? (
          <p role="status">Loading blog posts...</p>
        ) : (
          <DataTable
            rows={items}
            onEdit={(post) => navigate(`/admin/blog/${encodeURIComponent(post.slug)}/edit`)}
            onDelete={(post) => void remove(post.slug)}
            columns={[
              { header: "Image", render: (post) => post.image ? <img className="thumb" src={post.image} alt="" /> : "-" },
              { header: "Title", render: (post) => post.title },
              { header: "Slug", render: (post) => <code>{post.slug}</code> },
              { header: "Date", render: (post) => post.date },
            ]}
          />
        )}
      </AdminCard>
    </>
  );
}
