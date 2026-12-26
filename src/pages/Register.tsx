import { useState } from "react";
import Button from "../components/Button";
import Field from "../components/Field";
import SmartLink from "../components/SmartLink";
import { email, useForm } from "../components/useForm";
import AuthLayout from "../layouts/AuthLayout";
import {supabase} from "../supabaseclient";
import { useNavigate } from "react-router-dom";
import SHA256 from "crypto-js/sha256";
import Hex from "crypto-js/enc-hex";

const password = (value: string) => {
  const missing = [];
  if (value.length < 8) missing.push("minimal 8 karakter");
  if (!/[A-Z]/.test(value)) missing.push("huruf besar");
  if (!/[a-z]/.test(value)) missing.push("huruf kecil");
  return missing.length ? `Password harus memiliki ${missing.join(", ")}.` : undefined;
};

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { values, errors, setField, submit } = useForm(
    { email: "", password: "", remember: "" },
    { email, password },
    async (v) => {
      const { data, error } = await supabase.auth.signUp({
        email: v.email,
        password: v.password,
      });
      if (error) {
        alert(error.message);
        return;
      }

      if(data.user){
        const { error: insertError } = await supabase
          .from("users")
          .insert({
            email: v.email,
            password: SHA256(v.password).toString(Hex),
            role: "Visitor"
          });

          if (insertError) {
          alert(insertError.message);
          return;
        }
      }
      alert("Registrasi berhasil!");
      navigate("/login");

    }
  );
  const passwordRequirements = [
    { label: "Minimal 8 karakter", met: values.password.length >= 8 },
    { label: "Huruf besar", met: /[A-Z]/.test(values.password) },
    { label: "Huruf kecil", met: /[a-z]/.test(values.password) },
  ];

  return (
    <AuthLayout title="Welocome To Scriptax" subtitle="Register Now">
      <form className="form" onSubmit={submit} noValidate>
        <Field name="email" label="E-mailadres" type="email" value={values.email} onChange={setField} error={errors.email} />
        <div className="field-wrap">
          <div className="field register-password">
            <div className="field-row">
              <label htmlFor="register-password">Password</label>
              <SmartLink className="link" href="/forgot-password"></SmartLink>
            </div>
            <span className="register-password__input">
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={values.password}
                onChange={(e) => setField("password", e.target.value)}
                aria-describedby={errors.password ? "password-error password-requirements" : "password-requirements"}
                aria-invalid={!!errors.password}
              />
              <button
                className="register-password__toggle"
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                  {showPassword && <path d="m4 4 16 16" stroke="currentColor" strokeWidth="1.8" />}
                </svg>
              </button>
            </span>
            {errors.password && <em id="password-error" role="alert">{errors.password}</em>}
            <ul className="register-password__requirements" id="password-requirements">
              {passwordRequirements.map(({ label, met }) => (
                <li className={met ? "is-met" : undefined} key={label}>
                  <span aria-hidden="true">{met ? "✓" : "○"}</span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Button type="submit">Register</Button>
        <p className="auth__alt">Have account? <a className="link" href="Login">Login</a></p>
      </form>
    </AuthLayout>
  );
}