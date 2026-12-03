import { Sprout } from "lucide-react";

export default function EmptyState({ title, text }) {
  return (
    <div className="card" style={{ textAlign: "center", padding: "48px 24px" }}>
      <Sprout size={36} color="var(--accent-2)" />
      <h2 style={{ fontSize: "1.3rem", margin: "12px 0 8px" }}>{title}</h2>
      <p style={{ color: "var(--muted)", maxWidth: 480, margin: "0 auto" }}>{text}</p>
    </div>
  );
}
