import SectionHeading from "@/components/SectionHeading";
import ProjectsGrid from "@/components/ProjectsGrid";
import EmptyState from "@/components/EmptyState";
import { projects } from "@/data/portfolio";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="section container">
      <SectionHeading
        eyebrow="Work"
        title="Projects"
        subtitle="Web apps, websites and hackathon builds, each with source code and a live demo."
      />
      {projects.length > 0 ? (
        <ProjectsGrid projects={projects} />
      ) : (
        <EmptyState
          title="Projects coming soon"
          text="I am a second-year student and currently learning the fundamentals. My first projects will appear here as soon as I publish them on GitHub."
        />
      )}
    </section>
  );
}
