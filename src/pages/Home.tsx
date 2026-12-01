import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { AboutSections } from "../portfolio/AboutSections";
import { aboutSectionId, aboutSectionLocation, ContactLinks, PageTitle, ProjectList, projectsSectionId, projectsSectionLocation } from "../portfolio/components";
import { profile } from "../portfolio/content";
import { projects } from "../portfolio/projects";

export default function Home() {
  return (
    <>
      <PageTitle title="백엔드 개발자 포트폴리오" />
      <section className="pf-hero" aria-labelledby="home-title">
        <div>
          <p className="pf-name"><strong>{profile.name}</strong><span lang="en">{profile.englishName}</span></p>
          <h1 id="home-title" lang="en">Backend<br />Developer</h1>
          <p className="pf-intro">{profile.introduction}</p>
          <ContactLinks />
        </div>
        <aside className="pf-profile" aria-labelledby="profile-title">
          <h2 id="profile-title">개발 프로필</h2>
          <dl>
            <div><dt>주요 기술</dt><dd>Java / Spring Boot</dd></div>
            <div><dt>데이터</dt><dd>MySQL / Redis</dd></div>
            <div><dt>전공</dt><dd>{profile.education.university} {profile.education.major}</dd></div>
          </dl>
          <div className="pf-profile-links">
            <Link className="pf-text-link" to={aboutSectionLocation}><span lang="en">About Me</span><ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="pf-text-link" to={projectsSectionLocation}><span lang="en">Projects</span><ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </aside>
      </section>
      <section className="pf-home-about" aria-labelledby={aboutSectionId}>
        <div className="pf-section-heading">
          <h2 id={aboutSectionId} tabIndex={-1} lang="en">About Me</h2>
        </div>
        <AboutSections heading="h3" />
      </section>
      <section className="pf-home-projects" aria-labelledby={projectsSectionId}>
        <div className="pf-section-heading">
          <h2 id={projectsSectionId} tabIndex={-1}>대표 프로젝트</h2>
          <Link className="pf-text-link" to="/projects">전체 프로젝트<ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <ProjectList items={projects} heading="h3" />
      </section>
    </>
  );
}
