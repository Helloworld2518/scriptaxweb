import { useEffect, useRef, useState, type FormEvent } from "react";
import Field from "./Field";
import { email, required, useForm } from "./useForm";
import { supabase } from "../supabaseclient";

export default function ContactForm() {
  const { values, errors, sent, setField, submit } = useForm(
    { name: "", email: "", phone: "", info: "", accept: "" },
    {
      name: required,
      email,
      accept: (v) => (v ? undefined : "Please accept the privacy policy"),
    },
    async (v) => {
      const now = new Date();
      const sendDate = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");
      const { error } = await supabase.from("message").insert({
        sender: v.name.trim(),
        email_sender: v.email.trim(),
        phone: v.phone.trim(),
        request: v.info.trim(),
        send_date: sendDate,
        is_read: false,
      });
      if (error) throw new Error(error.message);
    }
  );
  const editedFields = useRef({ name: false, email: false });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const fillFromUser = (user: { email?: string; user_metadata: Record<string, unknown> } | null) => {
      if (!user) {
        if (!editedFields.current.name) setField("name", "");
        if (!editedFields.current.email) setField("email", "");
        return;
      }

      const metadataName = user.user_metadata.full_name ?? user.user_metadata.name;
      const name = typeof metadataName === "string" && metadataName.trim()
        ? metadataName.trim()
        : user.email?.split("@")[0] ?? "";
      if (!editedFields.current.name) setField("name", name);
      if (!editedFields.current.email) setField("email", user.email ?? "");
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN") fillFromUser(session?.user ?? null);
      if (event === "SIGNED_OUT") fillFromUser(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const updateField = (name: string, value: string) => {
    if (name === "name" || name === "email") editedFields.current[name] = true;
    setField(name, value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      await submit(event);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send your message.";
      console.error("Gagal mengirim pesan contact:", message);
      setSubmitError(`Unable to send your message: ${message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) return <p className="notice">Thank you! We will send you a non-binding offer within 24 hours.</p>;

  return (
    <form className="form" onSubmit={(event) => void handleSubmit(event)} noValidate>
      <Field name="name" label="Name" required value={values.name} onChange={updateField} error={errors.name} />
      <Field name="email" label="Email" type="email" required value={values.email} onChange={updateField} error={errors.email} />
      <Field name="phone" label="Phone" type="tel" value={values.phone} onChange={updateField} />
      <Field name="info" label="Info" multiline value={values.info} onChange={updateField} />
      <label className="check">
        <input type="checkbox" checked={!!values.accept} onChange={(e) => setField("accept", e.target.checked ? "1" : "")} />
        <span>I agree to the privacy policy.</span>
      </label>
      {errors.accept && <em className="err" role="alert">{errors.accept}</em>}
      {submitError && <p className="err" role="alert">{submitError}</p>}
      <button className="btn btn--solid" type="submit" disabled={submitting}>
        {submitting ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
