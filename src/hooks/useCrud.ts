import { useState } from "react";

/** State CRUD in-memory. Ganti isi save/remove dengan panggilan API Anda. */
export function useCrud<T extends { id: number }>(initial: T[]) {
  const [items, setItems] = useState(initial);
  const [editing, setEditing] = useState<T | null>(null);

  const save = (data: Omit<T, "id">) => {
    if (editing) {
      setItems((p) => p.map((i) => (i.id === editing.id ? { ...i, ...data } : i))); // TODO: PUT
      setEditing(null);
    } else {
      setItems((p) => [{ ...data, id: Date.now() } as unknown as T, ...p]); // TODO: POST
    }
  };

  const remove = (id: number) => {
    if (!window.confirm("Delete this item?")) return;
    setItems((p) => p.filter((i) => i.id !== id)); // TODO: DELETE
    if (editing?.id === id) setEditing(null);
  };

  return { items, setItems, editing, setEditing, save, remove };
}
