import type { ReactNode } from "react";

export interface Column<T> { header: string; render: (row: T) => ReactNode }
interface Props<T> {
  rows: T[];
  columns: Column<T>[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  extra?: (row: T) => ReactNode;
}

export default function DataTable<T extends { id: number | string }>({ rows, columns, onEdit, onDelete, extra }: Props<T>) {
  const hasActions = !!(onEdit || onDelete || extra);
  return (
    <div className="tablewrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map((c) => <th key={c.header}>{c.header}</th>)}
            {hasActions && <th className="table__actions">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={columns.length + 1} className="table__empty">No data yet.</td></tr>}
          {rows.map((r) => (
            <tr key={r.id}>
              {columns.map((c) => <td key={c.header}>{c.render(r)}</td>)}
              {hasActions && (
                <td className="table__actions">
                  {extra?.(r)}
                  {onEdit && <button className="mini" onClick={() => onEdit(r)}>Edit</button>}
                  {onDelete && <button className="mini mini--danger" onClick={() => onDelete(r)}>Delete</button>}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
