import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { AcademicsPage } from "./pages/AcademicsPage";
import { AdmissionsPage } from "./pages/AdmissionsPage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { NewsPage } from "./pages/NewsPage";
import { NewsDetailPage } from "./pages/NewsDetailPage";
import { PortalPage } from "./pages/PortalPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RootLayout } from "./layouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "academics", Component: AcademicsPage },
      { path: "admissions", Component: AdmissionsPage },
      { path: "contact", Component: ContactPage },
      { path: "gallery", Component: GalleryPage },
      { path: "news", Component: NewsPage },
      { path: "news/:slug", Component: NewsDetailPage },
      { path: "portal", Component: PortalPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);