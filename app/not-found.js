import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="section container" style={{ textAlign: "center" }}>
      <h1 className="gradient-text" style={{ fontSize: "5rem", marginBottom: 8 }}>
        404
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: 24 }}>
        This page doesn&apos;t exist.
      </p>
      <Button href="/">Back to home</Button>
    </section>
  );
}
