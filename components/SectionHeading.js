export default function SectionHeading({ eyebrow, title, subtitle, as: Tag = "h1" }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag>{title}</Tag>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
