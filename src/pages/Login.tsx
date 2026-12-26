import Button from "../components/Button";
import Field from "../components/Field";
import SmartLink from "../components/SmartLink";
import { email, required, useForm } from "../components/useForm";
import AuthLayout from "../layouts/AuthLayout";
import { supabase } from "../supabaseclient";
import { useNavigate } from "react-router-dom";
import { SHA256 } from "crypto-js";
import Hex from "crypto-js/enc-hex";

export default function Login() {
  const navigate = useNavigate();
  const { values, errors, setField, submit } = useForm(
    { email: "", password: "", remember: "" },
    { email, password: required },
    async (v) => {
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: v.email,
    password: (v.password),
  });

  if (error) {
    alert(error.message);
    return;
  }

  const { data: userData, error: roleError } = await supabase
    .from("users")
    .select("role")
    .eq("email", v.email)
    .single();

  if (roleError) {
    alert(roleError.message);
    return;
  }

  if (userData.role === "Admin") {
    navigate("/admin");
  } else {
    navigate("/");
  }
}
  );

  return (
    <AuthLayout title="Welcome to Scriptax" subtitle="Silahkan Login/Register">
      <form className="form" onSubmit={submit} noValidate>
        <Field name="email" label="email" type="email" value={values.email} onChange={setField} error={errors.email} />
        <div className="field-wrap">
          <div className="field-row">
            <span>Password</span>
            <SmartLink className="link" href="/forgot-password">Forgot password?</SmartLink>
          </div>
          <Field name="password" label="" type="password" value={values.password} onChange={setField} error={errors.password} />
        </div>
        <label className="check">
          <input type="checkbox" checked={!!values.remember} onChange={(e) => setField("remember", e.target.checked ? "1" : "")} />
          <span>remember me?</span>
        </label>
        <Button type="submit">Login</Button>
        <p className="auth__alt">don't have account? <a className="link" href="Register">register now!</a></p>
      </form>
    </AuthLayout>
  );
}
