import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Home5Page from "@/pages/Home5Page";
import ContactPage from "@/pages/ContactPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import ScrollToTop from "@/shared/elements/ScrollToTop";
import AboutPage from "@/pages/AboutPage";
import PrivacyPage from "@/pages/PrivacyPage";
import TermsPage from "@/pages/TermsPage";
import PortfolioPage from "@/pages/PortfolioPage";
import BlogPage from "@/pages/BlogPage";
import BlogPostPage from "@/pages/BlogPostPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout headerStyle={5} footerStyle={5} />}>
          <Route path="/" element={<Home5Page />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Route>

        <Route element={<MainLayout headerStyle={5} footerStyle={2} />}>

          <Route path="/contact" element={<ContactPage />} />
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
