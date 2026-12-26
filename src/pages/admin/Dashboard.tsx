import { useEffect, useState } from "react";
import AdminCard from "../../components/admin/AdminCard";
import BarChart from "../../components/admin/BarChart";
import DataTable from "../../components/admin/DataTable";
import StatCard from "../../components/admin/StatCard";
import type { ContactMessage } from "../../data/admin";
import { supabase } from "../../supabaseclient";

interface MonthPoint { key: string; label: string; value: number }

const dateKey = (date: Date) => [
  date.getFullYear(),
  String(date.getMonth() + 1).padStart(2, "0"),
  String(date.getDate()).padStart(2, "0"),
].join("-");

const formatDate = (value: string) => {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  const date = Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)
    ? new Date(value)
    : new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
};

export default function Dashboard() {
  const [messageCount, setMessageCount] = useState<number | null>(null);
  const [messagesThisMonth, setMessagesThisMonth] = useState<number | null>(null);
  const [unreadMessageCount, setUnreadMessageCount] = useState<number | null>(null);
  const [contactsPerMonth, setContactsPerMonth] = useState<MonthPoint[]>([]);
  const [latestContacts, setLatestContacts] = useState<ContactMessage[]>([]);
  const [contactError, setContactError] = useState("");
  const [vacancyCount, setVacancyCount] = useState<number | null>(null);
  const [vacancyError, setVacancyError] = useState("");
  const [blogCount, setBlogCount] = useState<number | null>(null);
  const [blogError, setBlogError] = useState("");

  useEffect(() => {
    let active = true;
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const historyStart = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    const months: MonthPoint[] = Array.from({ length: 6 }, (_, index) => {
      const month = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
      return {
        key: dateKey(month).slice(0, 7),
        label: month.toLocaleDateString("en", { month: "short" }),
        value: 0,
      };
    });

    const loadMessages = async () => {
      const [totalResult, monthResult, recentResult, historyResult, unreadResult] = await Promise.all([
        supabase.from("message").select("id_message", { count: "exact", head: true }),
        supabase.from("message").select("id_message", { count: "exact", head: true })
          .gte("send_date", dateKey(monthStart))
          .lt("send_date", dateKey(nextMonthStart)),
        supabase.from("message")
          .select("id_message, sender, email_sender, phone, request, send_date, is_read")
          .order("send_date", { ascending: false })
          .limit(4),
        supabase.from("message").select("send_date")
          .gte("send_date", dateKey(historyStart))
          .lt("send_date", dateKey(nextMonthStart)),
        supabase.from("message").select("id_message", { count: "exact", head: true })
          .eq("is_read", false),
      ]);

      if (!active) return;
      const errors = [
        totalResult.error && `count: ${totalResult.error.message}`,
        monthResult.error && `monthly count: ${monthResult.error.message}`,
        recentResult.error && `latest messages: ${recentResult.error.message}`,
        historyResult.error && `chart: ${historyResult.error.message}`,
        unreadResult.error && `unread count: ${unreadResult.error.message}`,
      ].filter((message): message is string => !!message);

      errors.forEach((message) => console.error("Gagal memuat data contact:", message));
      setContactError(errors.join(" · "));

      if (!totalResult.error) setMessageCount(totalResult.count);
      if (!monthResult.error) setMessagesThisMonth(monthResult.count);
      if (!unreadResult.error) setUnreadMessageCount(unreadResult.count);
      if (!recentResult.error) {
        setLatestContacts((recentResult.data ?? []).map((message) => ({
          id: message.id_message,
          name: message.sender ?? "",
          email: message.email_sender ?? "",
          phone: message.phone ?? "",
          info: message.request ?? "",
          date: formatDate(message.send_date),
          read: message.is_read,
        })));
      }
      if (!historyResult.error) {
        const counts = new Map(months.map((month) => [month.key, 0]));
        (historyResult.data ?? []).forEach(({ send_date }) => {
          const key = send_date.slice(0, 7);
          if (counts.has(key)) counts.set(key, (counts.get(key) ?? 0) + 1);
        });
        setContactsPerMonth(months.map((month) => ({ ...month, value: counts.get(month.key) ?? 0 })));
      }
    };

    const loadVacancyCount = async () => {
      const { count, error } = await supabase
        .from("career")
        .select("career_id", { count: "exact", head: true });

      if (error) {
        console.error("Gagal memuat jumlah lowongan:", error.message);
        if (active) setVacancyError(error.message);
        return;
      }

      if (active) setVacancyCount(count);
    };

    const loadBlogCount = async () => {
      const { count, error } = await supabase
        .from("blog")
        .select("blog_slug", { count: "exact", head: true });

      if (error) {
        console.error("Gagal memuat jumlah blog:", error.message);
        if (active) setBlogError(error.message);
        return;
      }

      if (active) setBlogCount(count);
    };

    void loadMessages();
    void loadVacancyCount();
    void loadBlogCount();
    return () => { active = false; };
  }, []);

  return (
    <>
      <h1>Dashboard</h1>
      {contactError && <p className="err" role="alert">Gagal memuat data contact: {contactError}</p>}
      {vacancyError && <p className="err" role="alert">Gagal memuat jumlah lowongan: {vacancyError}</p>}
      {blogError && <p className="err" role="alert">Gagal memuat jumlah blog: {blogError}</p>}
      <div className="stats">
        <StatCard label="Contact messages" value={messageCount ?? "—"} />
        <StatCard label="Messages this month" value={messagesThisMonth ?? "—"} />
        <StatCard label="Unread messages" value={unreadMessageCount ?? "—"} />
        <StatCard label="Open vacancies" value={vacancyCount ?? "—"} />
        <StatCard label="Blog posts" value={blogCount ?? "—"} />
      </div>

      <div className="agrid">
        <AdminCard title="Contacts per month"><BarChart data={contactsPerMonth} /></AdminCard>
        <AdminCard title="Latest contacts">
          <DataTable
            rows={latestContacts}
            columns={[
              { header: "Name", render: (contact) => contact.name },
              { header: "Email", render: (contact) => contact.email },
              { header: "Date", render: (contact) => contact.date },
              { header: "Status", render: (contact) => <span className={`badge ${contact.read ? "" : "badge--new"}`}>{contact.read ? "Read" : "New"}</span> },
            ]}
          />
        </AdminCard>
      </div>
    </>
  );
}
