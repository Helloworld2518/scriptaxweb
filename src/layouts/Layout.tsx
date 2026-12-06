import { Outlet } from "react-router-dom";
import ContactSection from "../components/ContactSection";
import CookieBanner from "../components/CookieBanner";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ScrollToTop from "../components/ScrollToTop";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main><Outlet /></main>
      <ContactSection />
      <Footer />
      <CookieBanner />
    </>
  );
}
