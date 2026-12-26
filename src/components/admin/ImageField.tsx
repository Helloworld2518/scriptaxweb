import { useState, type ChangeEvent } from "react";
import { supabase } from "../../supabaseclient";

interface Props { label: string; value: string; onChange: (url: string) => void }

export default function ImageField({ label, value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const pick = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Pilih file gambar yang valid.");
      input.value = "";
      return;
    }

    setUploading(true);
    setError("");
    const fileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `upload/${crypto.randomUUID()}-${fileName}`;

    try {
      const { error: uploadError } = await supabase.storage
        .from("assets")
        .upload(path, file, { contentType: file.type, upsert: false });

      if (uploadError) {
        console.error("Gagal mengunggah gambar blog:", uploadError.message);
        setError(`Gagal mengunggah gambar: ${uploadError.message}`);
        return;
      }

      const { data } = supabase.storage.from("assets").getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (uploadError) {
      const message = uploadError instanceof Error ? uploadError.message : "Terjadi kesalahan saat mengunggah gambar.";
      console.error("Gagal mengunggah gambar blog:", message);
      setError(message);
    } finally {
      setUploading(false);
      input.value = "";
    }
  };

  return (
    <div className="field">
      <span>{label}</span>
      <input type="file" accept="image/*" onChange={(event) => void pick(event)} disabled={uploading} />
      {uploading && <small role="status">Uploading image...</small>}
      {error && <em role="alert">{error}</em>}
      {value && <img className="preview" src={value} alt="Preview" />}
    </div>
  );
}
