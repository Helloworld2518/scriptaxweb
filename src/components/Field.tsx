import type { ChangeEvent } from "react";

interface Props {
  name: string;
  label: string;
  value: string;
  onChange: (name: string, value: string) => void;
  type?: string;
  multiline?: boolean;
  required?: boolean;
  error?: string;
}

export default function Field({ name, label, value, onChange, type = "text", multiline, required, error }: Props) {
  const handle = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(name, e.target.value);
  return (
    <label className="field">
      <span>{label}{required && " *"}</span>
      {multiline ? (
        <textarea name={name} rows={4} value={value} onChange={handle} />
      ) : (
        <input name={name} type={type} value={value} onChange={handle} />
      )}
      {error && <em role="alert">{error}</em>}
    </label>
  );
}
