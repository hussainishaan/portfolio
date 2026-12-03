import { Wrench } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import SkillBar from "@/components/SkillBar";
import { skillGroups, tools } from "@/data/portfolio";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <section className="section container">
      <SectionHeading
        eyebrow="Toolbox"
        title="Skills"
        subtitle="Technologies I work with and how comfortable I am with each."
      />

      <div className="grid-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 90}>
            <div className="card" style={{ height: "100%" }}>
              <h2 style={{ fontSize: "1.2rem", marginBottom: 20 }}>{group.title}</h2>
              {group.skills.map((s) => (
                <SkillBar key={s.name} name={s.name} level={s.level} />
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <h2 className="subheading">
        <Wrench size={22} color="var(--accent)" /> Tools &amp; platforms
      </h2>
      <Reveal>
        <ul className="tools-wrap">
          {tools.map((t) => (
            <li className="tool" key={t}>
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
