import { Github, Linkedin, Download, ArrowRight } from "lucide-react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { profile, stats, projects } from "@/data/portfolio";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">
              <span className="pulse-dot" /> Open to internships &amp; hackathons
            </span>
            <h1>
              Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
            </h1>
            <p className="role">{profile.role}</p>
            <p className="tagline">{profile.tagline}</p>

            <div className="cta-row">
              <Button href="/about" icon={<ArrowRight size={18} />}>
                About me
              </Button>
              <Button href="/contact" variant="outline">
                Contact
              </Button>
              {profile.resumeUrl && profile.resumeUrl !== "#" && (
                <Button href={profile.resumeUrl} variant="outline" icon={<Download size={18} />}>
                  Resume
                </Button>
              )}
            </div>

            <div className="social-row">
              <a className="icon-btn" href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a className="icon-btn" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="avatar">{profile.initials}</div>
          </div>
        </div>
      </section>

      <section className="container">
        <Reveal>
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong className="gradient-text">{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {featured.length > 0 && (
        <section className="section container">
          <SectionHeading
            as="h2"
            eyebrow="Featured"
            title="Selected projects"
            subtitle="A few things I have built recently. See the Projects page for everything."
          />
          <div className="grid-3">
            {featured.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <ProjectCard {...p} />
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 32, textAlign: "center" }}>
            <Button href="/projects" variant="outline" icon={<ArrowRight size={18} />}>
              All projects
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
