import { useCallback, useEffect, useState, type FormEvent } from "react";
import AdminCard from "../../components/admin/AdminCard";
import DataTable from "../../components/admin/DataTable";
import Button from "../../components/Button";
import Field from "../../components/Field";
import { type Job } from "../../data/admin";
import { supabase } from "../../supabaseclient";

interface CareerRecord {
  career_id: number;
  job_name: string;
  city: string;
}

const toJob = (career: CareerRecord): Job => ({
  id: career.career_id,
  title: career.job_name,
  location: career.city,
});

function JobForm({ initial, onSubmit, onCancel }: { initial?: Job | null; onSubmit: (d: Omit<Job, "id">) => void; onCancel: () => void }) {
  const [v, setV] = useState({ title: initial?.title ?? "", location: initial?.location ?? "" });
  const change = (name: string, value: string) => setV((p) => ({ ...p, [name]: value }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!v.title.trim() || !v.location.trim()) return;
    onSubmit(v);
  };

  return (
    <form className="form" onSubmit={submit}>
      <Field name="title" label="Title" required value={v.title} onChange={change} />
      <Field name="location" label="Location" required value={v.location} onChange={change} />
      <div className="row">
        <Button type="submit">{initial ? "Update vacancy" : "Add vacancy"}</Button>
        {initial && <button type="button" className="btn btn--outline" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default function Careers() {
  const [items, setItems] = useState<Job[]>([]);
  const [editing, setEditing] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    const { data, error } = await supabase
      .from("career")
      .select("career_id, job_name, city")
      .order("career_id", { ascending: false });

    if (error) {
      console.error("Gagal memuat lowongan:", error.message);
      setErrorMessage(`Gagal memuat lowongan: ${error.message}`);
      setLoading(false);
      return;
    }

    setItems((data ?? []).map(toJob));
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const save = async (data: Omit<Job, "id">) => {
    const careerData = { job_name: data.title, city: data.location };
    const result = editing
      ? await supabase.from("career").update(careerData).eq("career_id", editing.id).select("career_id, job_name, city").single()
      : await supabase.from("career").insert(careerData).select("career_id, job_name, city").single();

    if (result.error) {
      console.error("Gagal menyimpan lowongan:", result.error.message);
      setErrorMessage(`Gagal menyimpan lowongan: ${result.error.message}`);
      return;
    }

    const savedJob = toJob(result.data);
    setItems((current) => editing
      ? current.map((job) => job.id === editing.id ? savedJob : job)
      : [savedJob, ...current]);
    setEditing(null);
    setErrorMessage("");
  };

  const remove = async (id: number) => {
    if (!window.confirm("Delete this item?")) return;

    const { error } = await supabase.from("career").delete().eq("career_id", id);
    if (error) {
      console.error("Gagal menghapus lowongan:", error.message);
      setErrorMessage(`Gagal menghapus lowongan: ${error.message}`);
      return;
    }

    setItems((current) => current.filter((job) => job.id !== id));
    if (editing?.id === id) setEditing(null);
    setErrorMessage("");
  };

  return (
    <>
      <h1>Career</h1>
      <div className="agrid agrid--form">
        <AdminCard title={editing ? "Edit vacancy" : "New vacancy"}>
          <JobForm key={editing?.id ?? "new"} initial={editing} onSubmit={save} onCancel={() => setEditing(null)} />
        </AdminCard>
        <AdminCard title="All vacancies">
          {errorMessage && <p className="err" role="alert">{errorMessage}</p>}
          {loading ? (
            <p>Loading vacancies...</p>
          ) : (
            <DataTable
              rows={items}
              onEdit={setEditing}
              onDelete={(r) => void remove(r.id)}
              columns={[
                { header: "Title", render: (j) => j.title },
                { header: "Location", render: (j) => j.location },
              ]}
            />
          )}
        </AdminCard>
      </div>
    </>
  );
}
