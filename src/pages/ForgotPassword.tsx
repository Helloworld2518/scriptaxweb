import Button from "../components/Button";
import Field from "../components/Field";
import SmartLink from "../components/SmartLink";
import { email, useForm } from "../components/useForm";
import AuthLayout from "../layouts/AuthLayout";

export default function ForgotPassword() {
  const { values, errors, sent, setField, submit } = useForm(
    { email: "" },
    { email },
    (v) => console.log("forgot submit", v) // TODO: sambungkan ke API Anda
  );

  return (
    <AuthLayout title="Wachtwoord vergeten?" subtitle="Vul je e-mailadres in om een resetlink te ontvangen">
      {sent ? (
        <p className="notice">Als dit e-mailadres bekend is, ontvang je een resetlink.</p>
      ) : (
        <form className="form" onSubmit={submit} noValidate>
          <Field name="email" label="E-mailadres" type="email" value={values.email} onChange={setField} error={errors.email} />
          <Button type="submit">Verstuur link</Button>
        </form>
      )}
      <p className="auth__alt"><SmartLink className="link" href="/login">Terug naar inloggen</SmartLink></p>
    </AuthLayout>
  );
}
