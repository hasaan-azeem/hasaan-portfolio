import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home5Page from "@/pages/Home5Page";
import ContactPage from "@/pages/ContactPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import ScrollToTop from "@/shared/elements/ScrollToTop";
import AboutPage from "@/pages/AboutPage";
import ProjectsPage from "@/pages/ProjectsPage";
import CaseStudiesPage from "@/pages/CaseStudiesPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
    <Routes>
      <Route element={<MainLayout headerStyle={5} footerStyle={5} />}>
        <Route path="/" element={<Home5Page />} />
      </Route>

      <Route element={<MainLayout headerStyle={5} footerStyle={2} />}>
        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Legacy template URLs */}
      <Route path="/contact-1" element={<Navigate to="/contact" replace />} />
      <Route path="/contact-2" element={<Navigate to="/contact" replace />} />
      <Route path="/index-dark" element={<Navigate to="/" replace />} />
      <Route path="/index-5" element={<Navigate to="/" replace />} />
      <Route path="/index-5-dark" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}
