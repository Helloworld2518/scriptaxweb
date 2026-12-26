export default function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="bars" role="img" aria-label="Contacts per month">
      {data.map((d) => (
        <div key={d.label} className="bars__col">
          <span>{d.value}</span>
          <i style={{ height: `${(d.value / max) * 100}%` }} />
          <small>{d.label}</small>
        </div>
      ))}
    </div>
  );
}
