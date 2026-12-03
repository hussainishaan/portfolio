import Link from "next/link";

/**
 * Reusable button.
 * Props:
 *  - variant: "primary" | "outline"
 *  - size:    "md" | "sm"
 *  - href:    internal path ("/x") renders <Link>, external URL renders <a>
 *  - icon:    optional Lucide icon element
 * Without `href` it renders a real <button>.
 */
export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  icon,
  external = false,
  className = "",
  ...rest
}) {
  const classes = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`.trim();
  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (href) {
    const isExternal = external || /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
