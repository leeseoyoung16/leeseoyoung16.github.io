import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { PageTitle } from "../portfolio/components";

export default function NotFound() {
  return (
    <>
      <PageTitle title="페이지를 찾을 수 없어요" />
      <header className="pf-page-intro"><h1>페이지를 찾을 수 없어요</h1></header>
      <Link className="pf-text-link" to="/">홈으로 이동<ArrowRight size={17} aria-hidden="true" /></Link>
    </>
  );
}
