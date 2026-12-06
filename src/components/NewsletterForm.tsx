import Button from "./Button";
import Field from "./Field";
import { email, required, useForm } from "./useForm";

export default function NewsletterForm() {
  const { values, errors, sent, setField, submit } = useForm(
    { email: "", accept: "" },
    { email, accept: required },
    (v) => console.log("newsletter submit", v) // TODO: sambungkan ke API Anda
  );

  if (sent) return <p className="notice notice--light">Subscribed. Thank you!</p>;

  return (
    <form className="form form--dark" onSubmit={submit} noValidate>
      <Field name="email" label="Email" type="email" value={values.email} onChange={setField} error={errors.email} />
      <label className="check">
        <input type="checkbox" checked={!!values.accept} onChange={(e) => setField("accept", e.target.checked ? "1" : "")} />
        <span>I agree to the privacy policy</span>
      </label>
      {errors.accept && <em className="err" role="alert">Please accept the privacy policy</em>}
      <Button type="submit" variant="light">Subscribe</Button>
    </form>
  );
}
