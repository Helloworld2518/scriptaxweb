import Button from "../components/Button";
import Field from "../components/Field";
import SmartLink from "../components/SmartLink";
import { email, required, useForm } from "../components/useForm";
import AuthLayout from "../layouts/AuthLayout";

export default function Register() {
  const { values, errors, setField, submit } = useForm(
    { email: "", password: "", remember: "" },
    { email, password: required },
    (v) => console.log("login submit", v) // TODO: sambungkan ke API autentikasi Anda
  );

  return (
    <AuthLayout title="Welkom terug" subtitle="Voer je gegevens in om in te loggen">
      <form className="form" onSubmit={submit} noValidate>
        <Field name="email" label="E-mailadres" type="email" value={values.email} onChange={setField} error={errors.email} />
        <div className="field-wrap">
          <div className="field-row">
            <span>Wachtwoord</span>
            <SmartLink className="link" href="/forgot-password">Wachtwoord vergeten?</SmartLink>
          </div>
          <Field name="password" label="" type="password" value={values.password} onChange={setField} error={errors.password} />
        </div>
        <label className="check">
          <input type="checkbox" checked={!!values.remember} onChange={(e) => setField("remember", e.target.checked ? "1" : "")} />
          <span>Onthouden</span>
        </label>
        <Button type="submit">Inloggen</Button>
        <p className="auth__alt">Heb je nog geen account? <a className="link" href="#">Maak er een aan</a></p>
      </form>
    </AuthLayout>
  );
}