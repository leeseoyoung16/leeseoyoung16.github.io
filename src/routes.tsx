import { Navigate, type RouteObject } from "react-router";
import App from "./App";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import { aboutSectionLocation, PortfolioLayout } from "./portfolio/components";

// 모든 페이지는 여기에만 등록한다. App(src/App.tsx)은 모든 페이지를 감싸고 <Outlet />에 현재 페이지를 그린다.
export const routes: RouteObject[] = [
  {
    element: <App />,
    children: [
      {
        element: <PortfolioLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: "about", element: <Navigate to={aboutSectionLocation} replace /> },
          { path: "projects", element: <Projects /> },
          { path: "projects/:slug", element: <ProjectDetail /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
];
