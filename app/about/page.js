import { Target, Heart, GraduationCap, CheckCircle2, MapPin, Mail } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { about, education, profile } from "@/data/portfolio";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section container">
      <SectionHeading
        eyebrow="About me"
        title="A bit about who I am"
        subtitle="My background, what I enjoy, and where I want to go."
      />

      <div className="two-col">
        <Reveal>
          <div className="card">
            {about.summary.map((para, i) => (
              <p key={i} style={{ color: "var(--muted)" }}>
                {para}
              </p>
            ))}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 8 }}>
              <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                <MapPin size={18} color="var(--accent)" /> {profile.location}
              </span>
              <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                <Mail size={18} color="var(--accent)" /> {profile.email}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card">
            <h2 className="subheading" style={{ margin: "0 0 16px", fontSize: "1.25rem" }}>
              <Heart size={20} color="var(--accent)" /> Interests
            </h2>
            <ul className="tag-row" style={{ marginBottom: 0 }}>
              {about.interests.map((interest) => (
                <li className="tag" key={interest}>
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="grid-2" style={{ marginTop: 20 }}>
        <Reveal>
          <div className="card" style={{ height: "100%" }}>
            <h2 className="subheading" style={{ margin: "0 0 16px", fontSize: "1.25rem" }}>
              <Target size={20} color="var(--accent)" /> Career goals
            </h2>
            <ul className="check-list">
              {about.goals.map((goal) => (
                <li key={goal}>
                  <CheckCircle2 size={18} />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card" style={{ height: "100%" }}>
            <h2 className="subheading" style={{ margin: "0 0 16px", fontSize: "1.25rem" }}>
              <GraduationCap size={20} color="var(--accent)" /> Education
            </h2>
            <div className="stack">
              {education.map((e) => (
                <div key={e.degree}>
                  <h3 style={{ margin: 0, fontSize: "1.05rem" }}>{e.degree}</h3>
                  <p style={{ margin: 0, color: "var(--accent)", fontWeight: 600 }}>{e.school}</p>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.9rem" }}>
                    {e.period} · {e.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
