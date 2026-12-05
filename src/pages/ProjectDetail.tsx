import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { PageTitle } from "../portfolio/components";
import { projectAsset, projects, type FeatureGroup, type ProjectSection } from "../portfolio/projects";
import NotFound from "./NotFound";

function Architecture({ architecture }: { architecture: NonNullable<ProjectSection["architecture"]> }) {
  const { services, registry, connections } = architecture;
  return (
    <figure className="pf-architecture">
      <figcaption>AWS EC2 <span>Docker Compose</span></figcaption>
      <div className="pf-architecture-diagram">
        <div className="pf-architecture-registry"><strong>{registry.label}</strong><span>{registry.text}</span></div>
        <div className="pf-architecture-stem" aria-hidden="true" />
        <ul className="pf-architecture-services" aria-label="업무 서비스">
          {services.map(({ label, text }) => <li key={text}><strong>{label}</strong><code>{text}</code></li>)}
        </ul>
      </div>
      <dl className="pf-architecture-connections" aria-label="OpenFeign을 통한 주요 서비스 호출">
        {connections.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}
      </dl>
    </figure>
  );
}

function Features({ overview, features }: { overview: string; features: readonly FeatureGroup[] }) {
  return (
    <section className="pf-case pf-features" aria-labelledby="case-features">
      <h2 id="case-features">주요 기능</h2>
      <p className="pf-features-overview">{overview}</p>
      <div className="pf-features-grid">
        {features.map(({ audience, items }) => (
          <section key={audience} className="pf-feature-group" aria-label={audience}>
            <h3>{audience}</h3>
            <dl>{items.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
          </section>
        ))}
      </div>
    </section>
  );
}

function DetailSection({ section, id }: { section: ProjectSection; id: string }) {
  const { title, intro, quote, points, flow, metrics, architecture, links } = section;
  return (
    <section className="pf-case" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className={`pf-case-layout${links && !architecture ? " pf-case-with-links" : ""}`}>
        <div className="pf-case-copy">
          {intro && <p>{intro}</p>}
          {quote && <blockquote>“{quote}”</blockquote>}
          {points && <dl className="pf-case-points">{points.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>}
          {metrics && (
            <table className="pf-case-metrics">
              <caption>{metrics.caption}</caption>
              <thead><tr><td /><th scope="col">{metrics.before}</th><td aria-hidden="true" /><th scope="col">{metrics.after}</th></tr></thead>
              <tbody>{metrics.rows.map(({ label, before, after }) => (
                <tr key={label}><th scope="row">{label}</th><td>{before}</td><td aria-hidden="true">→</td><td>{after}</td></tr>
              ))}</tbody>
            </table>
          )}
          {flow && <ol className="pf-case-flow">{flow.map(({ label, text }) => <li key={label}><strong>{label}</strong><p>{text}</p></li>)}</ol>}
          {architecture && <Architecture architecture={architecture} />}
        </div>
        {links && (
          <aside className="pf-case-links" aria-label={`${title} 관련 코드와 자료`}>
            <p>코드와 근거</p>
            <ul>{links.map(({ label, href, note }) => (
              <li key={href}><a href={href}>{label}<ArrowUpRight size={15} aria-hidden="true" /></a>{note && <p>{note}</p>}</li>
            ))}</ul>
          </aside>
        )}
      </div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const from = (location.state as { from?: string } | null)?.from;
  const back = from === "/" ? { to: "/", label: "홈으로 돌아가기" } : { to: "/projects", label: "프로젝트 목록" };
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFound />;

  const { name, subtitle, subtitleLang, description, role, period, context, preview, heroImage, video, demo, store, repository, readme, stack, overview, features, sections } = project;
  const image = heroImage ?? preview;
  return (
    <article className="pf-detail">
      <PageTitle title={name} />
      <Link
        className="pf-text-link"
        to={back.to}
        onClick={(event) => {
          // 카드에서 들어왔다면 뒤로 가기로 돌아가 이전 페이지의 스크롤 위치를 그대로 복원한다.
          if (from === "/" || from === "/projects") {
            event.preventDefault();
            navigate(-1);
          }
        }}
      >
        <ArrowLeft size={17} aria-hidden="true" />{back.label}
      </Link>
      <header className={`pf-case-hero${video || image ? " pf-case-hero-with-video" : ""}`}>
        <div>
          <h1>{name}</h1>
          <p className="pf-case-subtitle" lang={subtitleLang}>{subtitle}</p>
          <p className="pf-case-description">{description}</p>
          <p className="pf-project-meta">{role} <span aria-hidden="true">|</span> {period}</p>
          <p className="pf-project-meta">{context}</p>
          <div className="pf-project-actions">
            {!video && <a className="pf-project-action pf-project-action-primary" href={demo.href}><Play size={16} aria-hidden="true" />{demo.label}</a>}
            {store && <a className="pf-project-action" href={store.href}>{store.label}<ArrowUpRight size={16} aria-hidden="true" /></a>}
            <a className="pf-project-action" href={repository}>GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          {store?.note && <p className="pf-store-note">{store.note}</p>}
        </div>
        {video ? (
          <figure className="pf-case-demo">
            <video controls preload="none" playsInline width={400} height={226} src={projectAsset(video.file)} poster={projectAsset(video.poster)} aria-label={`${name} 시연 영상`} aria-describedby="demo-caption" />
            <figcaption id="demo-caption">{video.description} <a href={demo.href}>{demo.label}</a></figcaption>
          </figure>
        ) : image && (
          <figure className="pf-case-demo">
            <img className="pf-project-preview" src={projectAsset(image.src)} alt={image.alt} width={image.width} height={image.height} decoding="async" />
            {image.caption && <figcaption>{image.caption}</figcaption>}
          </figure>
        )}
      </header>
      <Features overview={overview} features={features} />
      {sections.map((section, index) => <DetailSection key={section.title} section={section} id={`case-${index + 1}`} />)}
      <section className="pf-case pf-case-footer" aria-labelledby="case-stack">
        <h2 id="case-stack">기술 스택</h2>
        <ul className="pf-project-stack" aria-label="프로젝트 기술">{stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <a className="pf-text-link" href={readme}>README에서 더 보기<ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>
    </article>
  );
}
