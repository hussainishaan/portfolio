import { Github, ExternalLink } from "lucide-react";
import Button from "./Button";

export default function ProjectCard({ title, description, tags, category, github, demo }) {
  return (
    <article className="card project-card">
      <span className="category">{category}</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <ul className="tag-row">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>

      <div className="card-actions">
        <Button href={github} variant="outline" size="sm" icon={<Github size={16} />}>
          Code
        </Button>
        <Button href={demo} size="sm" icon={<ExternalLink size={16} />}>
          Live demo
        </Button>
      </div>
    </article>
  );
}
