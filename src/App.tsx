import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import SchemaMarkup from "./components/SchemaMarkup";

// Pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import DoctorsAdmin from "./pages/DoctorsAdmin";
import Facilities from "./pages/Facilities";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  // Read hash deep-link on load and set proper router state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const pageId = hash.replace("#/", "");
        const validPages = [
          "home",
          "about",
          "services",
          "doctors",
          "doctors-admin",
          "facilities",
          "appointment",
          "contact",
          "privacy",
          "terms"
        ];
        if (validPages.includes(pageId)) {
          setCurrentPage(pageId);
        } else {
          setCurrentPage("home");
        }
      } else {
        setCurrentPage("home");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    // Trigger on initial print load
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Dynamically select target views
  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <Home setCurrentPage={setCurrentPage} />;
      case "about":
        return <AboutUs />;
      case "services":
        return <Services setCurrentPage={setCurrentPage} />;
      case "doctors":
        return <Doctors setCurrentPage={setCurrentPage} />;
      case "doctors-admin":
        return <DoctorsAdmin />;
      case "facilities":
        return <Facilities />;
      case "appointment":
        return <Appointment />;
      case "contact":
        return <Contact />;
      case "privacy":
      case "terms":
        return <Legal />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* Schema Structured SEO Markup Dynamic injection */}
      <SchemaMarkup />

      {/* Corporate Sticky Navbar */}
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Primary Routing Frame with smooth rendering wrapper */}
      <main className="flex-grow transition-opacity duration-300">
        {renderCurrentPage()}
      </main>

      {/* Floating Micro-interactive WhatsApp element */}
      <FloatingWhatsApp />

      {/* Corporate Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

