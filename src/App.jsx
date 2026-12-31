import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { initAnalytics, trackPageView } from "./lib/analytics.js";
import { MotionConfig } from "framer-motion";
import { ModalProvider } from "./components/ModalContext.jsx";
import { FavoritesProvider } from "./components/FavoritesContext.jsx";
import InspectionModal from "./components/InspectionModal.jsx";
import EstateQuickViewModal from "./components/EstateQuickViewModal.jsx";
import PaymentCalculatorModal from "./components/PaymentCalculatorModal.jsx";
import FavoritesModal from "./components/FavoritesModal.jsx";
import PromoPopup from "./components/PromoPopup.jsx";
import WelcomePopup from "./components/WelcomePopup.jsx";
import Preloader from "./components/Preloader.jsx";
import Layout from "./components/Layout.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Estates = lazy(() => import("./pages/Estates.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const EstateDetail = lazy(() => import("./pages/EstateDetail.jsx"));
const Testimonials = lazy(() => import("./pages/Testimonials.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const News = lazy(() => import("./pages/News.jsx"));
const NewsPost = lazy(() => import("./pages/NewsPost.jsx"));
const Privacy = lazy(() => import("./pages/Privacy.jsx"));
const Admin = lazy(() => import("./pages/Admin.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-5">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-mint border-t-g2" aria-label="Loading page" />
    </div>
  );
}

function AnalyticsTracker() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    initAnalytics();
  }, []);
  useEffect(() => {
    trackPageView(`${pathname}${search}`);
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AnalyticsTracker />
      <Preloader />
      <FavoritesProvider>
        <ModalProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route path="estates" element={<Estates />} />
                <Route path="estates/:slug" element={<EstateDetail />} />
                <Route path="news" element={<News />} />
                <Route path="news/:slug" element={<NewsPost />} />
                <Route path="testimonials" element={<Testimonials />} />
                <Route path="book" element={<Contact />} />
                <Route path="contact" element={<Contact />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="privacy-policy" element={<Privacy />} />
                <Route path="admin" element={<Admin />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
          <InspectionModal />
          <EstateQuickViewModal />
          <PaymentCalculatorModal />
          <FavoritesModal />
          <PromoPopup />
          <WelcomePopup />
        </ModalProvider>
      </FavoritesProvider>
    </MotionConfig>
  );
}
