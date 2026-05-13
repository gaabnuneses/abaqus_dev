type StatusCardProps = {
  label: string;
  value: string;
  accent?: "cyan" | "green" | "yellow";
};

export function StatusCard({ label, value, accent = "cyan" }: StatusCardProps) {
  return (
    <div className={`status-card accent-${accent}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
