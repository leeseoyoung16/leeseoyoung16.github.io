import type { ReactNode } from "react";
import { profile } from "./content";

type Heading = "h2" | "h3";

function ProfileSection({ id, title, heading: Heading, children }: { id: string; title: string; heading: Heading; children: ReactNode }) {
  return (
    <section className="pf-about-section" aria-labelledby={id}>
      <Heading id={id} lang="en">{title}</Heading>
      <div>{children}</div>
    </section>
  );
}

export function AboutSections({ heading }: { heading: Heading }) {
  const { education, awards, activities, certifications, skills } = profile;
  return (
    <div className="pf-about-sections">
      <ProfileSection id="education" title="Education" heading={heading}>
        <p className="pf-school">{education.university} {education.major}</p>
        <p className="pf-muted">{education.graduation}</p>
        <dl className="pf-gpa"><dt>GPA</dt><dd>{education.gpa}</dd></dl>
      </ProfileSection>
      <ProfileSection id="awards" title="Awards" heading={heading}>
        <ul className="pf-about-list">{awards.map((award) => <li key={award}>{award}</li>)}</ul>
      </ProfileSection>
      <ProfileSection id="activities" title="Activities" heading={heading}>
        <ul className="pf-about-list">{activities.map((item) => <li key={item}>{item}</li>)}</ul>
      </ProfileSection>
      <ProfileSection id="certifications" title="Certifications" heading={heading}>
        <ul className="pf-about-list">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
      </ProfileSection>
      <ProfileSection id="skills" title="Skills" heading={heading}>
        <dl className="pf-skills">
          {skills.map(({ category, items }) => (
            <div key={category}><dt>{category}</dt><dd><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></dd></div>
          ))}
        </dl>
      </ProfileSection>
    </div>
  );
}
