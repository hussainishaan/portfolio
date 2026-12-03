import { BadgeCheck, Award, Trophy } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import EmptyState from "@/components/EmptyState";
import { achievements } from "@/data/portfolio";

export const metadata = { title: "Achievements" };

function Group({ title, icon: Icon, items }) {
  if (!items || items.length === 0) return null;
  return (
    <>
      <h2 className="subheading">
        <Icon size={24} color="var(--accent)" /> {title}
      </h2>
      <div className="grid-3">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 80}>
            <div className="card achievement" style={{ height: "100%" }}>
              <span className="ico">
                <Icon size={22} />
              </span>
              <div>
                <h4>{item.title}</h4>
                <p>
                  {item.issuer} · {item.year}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default function AchievementsPage() {
  const total =
    achievements.certifications.length +
    achievements.awards.length +
    achievements.hackathons.length;

  return (
    <section className="section container">
      <SectionHeading
        eyebrow="Recognition"
        title="Achievements"
        subtitle="Certifications, awards and hackathon participation."
      />
      {total === 0 ? (
        <EmptyState
          title="Nothing here yet"
          text="I am working towards my first certifications and hackathons. They will be listed here as I complete them."
        />
      ) : (
        <>
          <Group title="Certifications" icon={BadgeCheck} items={achievements.certifications} />
          <Group title="Awards" icon={Award} items={achievements.awards} />
          <Group title="Hackathons" icon={Trophy} items={achievements.hackathons} />
        </>
      )}
    </section>
  );
}
