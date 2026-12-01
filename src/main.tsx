import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router";
import { routes } from "./routes";
import "./styles.css";
import "./portfolio/portfolio.css";

// GitHub Pages에는 하위 주소용 SPA 폴백이 없어서, 배포 빌드는 해시 라우팅을 쓴다.
const router = import.meta.env.MODE === "github-pages" ? createHashRouter(routes) : createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
