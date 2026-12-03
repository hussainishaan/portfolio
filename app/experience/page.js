import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import EmptyState from "@/components/EmptyState";
import { experience } from "@/data/portfolio";

export const metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <section className="section container">
      <SectionHeading
        eyebrow="Journey"
        title="Experience"
        subtitle="Internships, leadership roles and activities that shaped my skills."
      />

      {experience.length === 0 ? (
        <EmptyState
          title="Just getting started"
          text="I do not have internship experience yet. I am focused on building strong fundamentals and I am looking for my first opportunity."
        />
      ) : (
        <div className="timeline">
          {experience.map((item, i) => (
            <Reveal key={item.role + item.org} delay={i * 80} className="timeline-item">
              <div className="card">
                <div className="timeline-head">
                  <h3>{item.role}</h3>
                  <span className="period">{item.period}</span>
                </div>
                <p className="org">
                  <Briefcase size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                  {item.org} · {item.type}
                </p>
                <ul className="bullets">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
