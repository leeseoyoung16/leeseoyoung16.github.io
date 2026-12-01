import { PageIntro, ProjectList } from "../portfolio/components";
import { projects } from "../portfolio/projects";

export default function Projects() {
  return (
    <>
      <PageIntro title="Projects">프로젝트에서 맡은 역할과 기술을 선택한 이유를 정리했습니다.</PageIntro>
      <ProjectList items={projects} heading="h2" />
    </>
  );
}
