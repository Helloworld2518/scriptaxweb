import { useState, type FormEvent } from "react";

type Values = Record<string, string>;
type Rules = Record<string, (v: string) => string | undefined>;

export const required = (v: string) => (v.trim() ? undefined : "This field is required");
export const email = (v: string) => (/^\S+@\S+\.\S+$/.test(v) ? undefined : "Enter a valid email address");

/** Form state + validasi sederhana. onSubmit = tempat Anda memanggil API/database sendiri. */
export function useForm(initial: Values, rules: Rules, onSubmit: (v: Values) => void | Promise<void>) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Values>({});
  const [sent, setSent] = useState(false);

  const setField = (name: string, value: string) => setValues((p) => ({ ...p, [name]: value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found: Values = {};
    for (const k in rules) {
      const msg = rules[k](values[k] ?? "");
      if (msg) found[k] = msg;
    }
    setErrors(found);
    if (Object.keys(found).length) return;
    await onSubmit(values);
    setValues(initial);
    setSent(true);
  };

  return { values, errors, sent, setField, submit };
}
