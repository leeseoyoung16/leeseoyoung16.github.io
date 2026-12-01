import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Github, Mail } from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router";
import { profile } from "./content";
import { projectAsset, type PortfolioProject } from "./projects";

export const aboutSectionId = "about-me";
export const aboutSectionLocation = { pathname: "/", hash: `#${aboutSectionId}` };
export const projectsSectionId = "featured-projects";
export const projectsSectionLocation = { pathname: "/", hash: `#${projectsSectionId}` };

export function PortfolioLayout() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);
  const mainRef = useRef<HTMLElement>(null);
  const atAbout = pathname === "/" && hash === aboutSectionLocation.hash;
  const atProjects = pathname === "/" && hash === projectsSectionLocation.hash;

  useEffect(() => {
    if (atAbout || atProjects) {
      document.getElementById(atAbout ? aboutSectionId : projectsSectionId)?.focus({ preventScroll: true });
    } else if (previousPath.current !== pathname) {
      mainRef.current?.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
  }, [atAbout, atProjects, pathname]);

  return (
    <div className="portfolio" data-scroll-to-about={(atAbout || atProjects) && navigationType !== "POP" ? "true" : undefined}>
      <a className="pf-skip" href="#main-content" onClick={(event) => {
        event.preventDefault();
        mainRef.current?.focus();
        mainRef.current?.scrollIntoView({ block: "start" });
      }}>본문으로 바로가기</a>
      <header className="pf-header">
        <div className="pf-wrap pf-header-inner">
          <Link to="/" className="pf-brand" lang="en">{profile.englishName}</Link>
          <nav className="pf-nav" aria-label="주 메뉴" lang="en">
            <Link to="/" aria-current={pathname === "/" && !atAbout && !atProjects ? "page" : undefined}>Home</Link>
            <Link to={aboutSectionLocation} aria-current={atAbout ? "location" : undefined}>About Me</Link>
            <NavLink to="/projects">Projects</NavLink>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} ref={mainRef} className="pf-wrap pf-main"><Outlet /></main>
      <footer className="pf-footer">
        <div className="pf-wrap pf-footer-inner">
          <span>© <span lang="en">{profile.englishName}</span></span>
          <span lang="en">{profile.role}</span>
        </div>
      </footer>
    </div>
  );
}

export function PageTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = `${title} | ${profile.name}`;
  }, [title]);
  return null;
}

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return <header className="pf-page-intro"><PageTitle title={title} /><h1 lang="en">{title}</h1><p>{children}</p></header>;
}

export function ContactLinks() {
  const { github, email, blog } = profile.contact;
  const links = [
    { label: "GitHub", href: github, Icon: Github },
    { label: "이메일", href: `mailto:${email}`, Icon: Mail },
    { label: "블로그", href: blog, Icon: BookOpen },
  ];
  return (
    <ul className="pf-contact-links" aria-label="연락처 및 외부 링크">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a className="pf-contact-item" href={href}><Icon size={17} aria-hidden="true" />{label}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectList({ items, heading }: { items: readonly PortfolioProject[]; heading: "h2" | "h3" }) {
  return (
    <ul className="pf-project-list">
      {items.map((project) => (
        <li key={project.slug}><ProjectCard project={project} heading={heading} /></li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, heading: Heading }: { project: PortfolioProject; heading: "h2" | "h3" }) {
  const { name, subtitle, subtitleLang, preview, thumbnail, description, role, period, context, stack, repository } = project;
  const { pathname } = useLocation();

  return (
    <article className={`pf-project-card${thumbnail ? " pf-project-card-with-thumb" : ""}`}>
      {preview && (
        <figure>
          <img className="pf-project-preview" src={projectAsset(preview.src)} alt={preview.alt} width={preview.width} height={preview.height} loading="lazy" decoding="async" />
          {preview.caption && <figcaption className="pf-project-preview-caption">{preview.caption}</figcaption>}
        </figure>
      )}
      <div className="pf-project-main">
      <div className="pf-project-body">
        <div>
          <Heading className="pf-project-name">{name} <span lang={subtitleLang}>{subtitle}</span></Heading>
          <p className="pf-project-summary">{description}</p>
          <p className="pf-project-meta">{role} <span aria-hidden="true">|</span> {period}</p>
          <p className="pf-project-meta">{context}</p>
        </div>
        <div className="pf-project-actions">
          <Link className="pf-project-action pf-project-action-primary" to={`/projects/${project.slug}`} state={{ from: pathname }} aria-label={`${name} 상세 보기`}>
            상세 보기<ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a className="pf-project-action" href={repository} aria-label={`${name} GitHub`}>GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      {thumbnail && (
        <div className="pf-project-thumb" aria-hidden="true">
          <img src={projectAsset(thumbnail.src)} alt="" width={thumbnail.width} height={thumbnail.height} loading="lazy" decoding="async" />
        </div>
      )}
      </div>
      {stack?.length ? <ul className="pf-project-stack" aria-label="프로젝트 기술">{stack.map((item) => <li key={item}>{item}</li>)}</ul> : null}
    </article>
  );
}
