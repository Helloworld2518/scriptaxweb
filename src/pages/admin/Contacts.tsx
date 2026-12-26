import { useEffect, useState } from "react";
import AdminCard from "../../components/admin/AdminCard";
import DataTable from "../../components/admin/DataTable";
import type { ContactMessage } from "../../data/admin";
import { supabase } from "../../supabaseclient";

interface MessageRecord {
  id_message: number | string;
  sender: string | null;
  email_sender: string | null;
  phone: string | null;
  request: string | null;
  send_date: string;
  is_read: boolean;
}

const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
};

const toContact = (message: MessageRecord): ContactMessage => ({
  id: message.id_message,
  name: message.sender ?? "",
  email: message.email_sender ?? "",
  phone: message.phone ?? "",
  info: message.request ?? "",
  date: formatDate(message.send_date),
  read: message.is_read,
});

export default function Contacts() {
  const [items, setItems] = useState<ContactMessage[]>([]);
  const [open, setOpen] = useState<ContactMessage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadMessages = async () => {
      const { data, error: queryError } = await supabase
        .from("message")
        .select("id_message, sender, email_sender, phone, request, send_date, is_read")
        .order("send_date", { ascending: false });

      if (!active) return;
      if (queryError) {
        console.error("Gagal memuat pesan contact:", queryError.message);
        setError(`Gagal memuat pesan: ${queryError.message}`);
      } else {
        setItems(((data ?? []) as MessageRecord[]).map(toContact));
      }
      setLoading(false);
    };

    void loadMessages();
    return () => { active = false; };
  }, []);

  const toggleRead = async (message: ContactMessage) => {
    const read = !message.read;
    const { error: updateError } = await supabase
      .from("message")
      .update({ is_read: read })
      .eq("id_message", message.id);

    if (updateError) {
      console.error("Gagal mengubah status pesan:", updateError.message);
      setError(`Gagal mengubah status pesan: ${updateError.message}`);
      return;
    }

    setItems((current) => current.map((item) => item.id === message.id ? { ...item, read } : item));
    setOpen((current) => current?.id === message.id ? { ...current, read } : current);
    setError("");
  };

  const remove = async (message: ContactMessage) => {
    if (!window.confirm("Delete this message?")) return;

    const { error: deleteError } = await supabase
      .from("message")
      .delete()
      .eq("id_message", message.id);

    if (deleteError) {
      console.error("Gagal menghapus pesan contact:", deleteError.message);
      setError(`Gagal menghapus pesan: ${deleteError.message}`);
      return;
    }

    setItems((current) => current.filter((item) => item.id !== message.id));
    if (open?.id === message.id) setOpen(null);
    setError("");
  };

  return (
    <>
      <h1>Contact</h1>
      <AdminCard>
        {error && <p className="err" role="alert">{error}</p>}
        {loading ? (
          <p role="status">Loading messages...</p>
        ) : (
          <DataTable
            rows={items}
            onDelete={(message) => void remove(message)}
            extra={(message) => (
              <>
                <button className="mini" onClick={() => setOpen(message)}>View</button>
                <button className="mini" onClick={() => void toggleRead(message)}>
                  {message.read ? "Mark unread" : "Mark read"}
                </button>
              </>
            )}
            columns={[
              { header: "Name", render: (message) => message.name },
              { header: "Email", render: (message) => message.email },
              { header: "Phone", render: (message) => message.phone || "-" },
              { header: "Date", render: (message) => message.date },
              { header: "Status", render: (message) => <span className={`badge ${message.read ? "" : "badge--new"}`}>{message.read ? "Read" : "New"}</span> },
            ]}
          />
        )}
      </AdminCard>

      {open && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="modal__box" onClick={(event) => event.stopPropagation()}>
            <h2>{open.name}</h2>
            <p><a className="link" href={`mailto:${open.email}`}>{open.email}</a> · {open.phone || "-"}</p>
            <p>{open.info}</p>
            <small>{open.date}</small>
            <div className="row"><button className="btn btn--solid" onClick={() => setOpen(null)}>Close</button></div>
          </div>
        </div>
      )}
    </>
  );
}
