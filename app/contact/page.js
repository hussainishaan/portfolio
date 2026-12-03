import { Mail, MapPin, Github, Linkedin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/portfolio";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const links = [
    { label: "GitHub", href: profile.socials.github, icon: Github },
    { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
  ];

  return (
    <section className="section container">
      <SectionHeading
        eyebrow="Get in touch"
        title="Contact"
        subtitle="Have an opportunity, a project idea or just want to say hi? Send me a message."
      />

      <div className="contact-grid">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={100}>
          <div className="card">
            <h2 style={{ fontSize: "1.25rem", marginBottom: 20 }}>Contact details</h2>

            <div className="contact-item">
              <span className="ico">
                <Mail size={20} />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>

            <div className="contact-item">
              <span className="ico">
                <MapPin size={20} />
              </span>
              <div>
                <small>Location</small>
                {profile.location}
              </div>
            </div>

            <h3 style={{ fontSize: "1.05rem", margin: "28px 0 14px" }}>Find me online</h3>
            {links.map(({ label, href, icon: Icon }) => (
              <div className="contact-item" key={label}>
                <span className="ico">
                  <Icon size={20} />
                </span>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
