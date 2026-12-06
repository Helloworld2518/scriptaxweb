import Button from "./Button";
import Field from "./Field";
import { email, required, useForm } from "./useForm";

export default function ContactForm() {
  const { values, errors, sent, setField, submit } = useForm(
    { name: "", email: "", phone: "", info: "", accept: "" },
    {
      name: required,
      email,
      accept: (v) => (v ? undefined : "Please accept the privacy policy"),
    },
    (v) => console.log("contact submit", v) // TODO: sambungkan ke API Anda
  );

  if (sent) return <p className="notice">Thank you! We will send you a non-binding offer within 24 hours.</p>;

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field name="name" label="Name" required value={values.name} onChange={setField} error={errors.name} />
      <Field name="email" label="Email" type="email" required value={values.email} onChange={setField} error={errors.email} />
      <Field name="phone" label="Phone" type="tel" value={values.phone} onChange={setField} />
      <Field name="info" label="Info" multiline value={values.info} onChange={setField} />
      <label className="check">
        <input type="checkbox" checked={!!values.accept} onChange={(e) => setField("accept", e.target.checked ? "1" : "")} />
        <span>I agree to the privacy policy.</span>
      </label>
      {errors.accept && <em className="err" role="alert">{errors.accept}</em>}
      <Button type="submit">Send</Button>
    </form>
  );
}
