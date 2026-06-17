import { useState, useEffect } from "react";
import { HOSPITAL_INFO } from "../data/hospitalData";
import { Phone, MapPin, Clock, Menu, X, HeartPulse, ChevronRight, Activity } from "lucide-react";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "services", label: "Services" },
    { id: "doctors", label: "Doctors" },
    { id: "facilities", label: "Facilities" },
    { id: "appointment", label: "Book Appointment" },
    { id: "contact", label: "Contact Us" }
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="w-full z-40 bg-white">
      {/* Top Utility Information Bar (Hidden on small mobile) */}
      <div className="bg-slate-50 border-b border-slate-100 text-slate-600 text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          
          {/* Emergency Alert & Address */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <span className="flex items-center gap-1.5 text-red-600 font-semibold uppercase tracking-wider text-[10px]">
              <span className="h-2 w-2 rounded-full bg-red-600 animate-ping"></span>
              Emergency 24x7:
            </span>
            <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="hover:text-sky-600 font-medium text-slate-900 transition-colors">
              {HOSPITAL_INFO.phoneDisplay}
            </a>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="flex items-center gap-1 text-[11px] text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-sky-600" />
              Near Mangerbuva Chowk, Nere Dattawadi
            </span>
          </div>

          {/* Opening Details / Quick Link */}
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden lg:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-sky-600" />
              IPD/Emergency 24 Hrs | OPD: 9 AM - 9 PM
            </span>
            <button 
              onClick={() => handleNavClick("appointment")}
              className="text-sky-700 hover:text-sky-900 font-semibold flex items-center gap-0.5"
            >
              Consultant Schedule <ChevronRight className="w-3 h-3" />
            </button>
          </div>

        </div>
      </div>

      {/* Main Navbar Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          isScrolled
            ? "sticky top-0 bg-white/95 backdrop-blur-md shadow-md py-3"
            : "py-4 bg-white"
        }`}
        style={isScrolled ? { position: "sticky", top: 0, zIndex: 100 } : {}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Brand/Logo Section */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="h-10 w-10 rounded-xl bg-sky-500 flex items-center justify-center text-white shadow-sm transition-all duration-300 group-hover:bg-sky-600">
              <Activity className="w-5.5 h-5.5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans font-bold text-slate-900 tracking-tight text-base sm:text-lg leading-normal">
                  Dattawadi
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-sky-55 text-sky-600 border border-sky-100">
                  Multispeciality
                </span>
              </div>
              <p className="font-sans text-[11px] text-slate-500 tracking-wide font-normal -mt-0.5">
                {HOSPITAL_INFO.tagline}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links (Large & Medium screens) */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  currentPage === item.id
                    ? "text-sky-700 bg-sky-50/70 shadow-[inset_0_1px_1px_rgba(0,0,0,0.01)]"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Admin Panel Link Placeholder for staffing dashboard */}
            <div className="ml-2 pl-2 border-l border-slate-200">
              <button
                onClick={() => handleNavClick("doctors-admin")}
                className="px-3 py-1.5 text-[11px] font-mono font-bold text-slate-400 hover:text-sky-600 border border-slate-200 hover:border-sky-200 rounded-lg transition-all"
                title="Staff Management Portal"
              >
                Staff Portal
              </button>
            </div>
          </nav>

          {/* Dynamic Mobile CTA Call buttons + Mobile trigger */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-3 py-2 rounded-lg transition-all"
            >
              <Phone className="w-3.5 h-3.5" /> Call Now
            </a>

            <button
              onClick={() => handleNavClick("appointment")}
              className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all"
            >
              Book Now
            </button>

            {/* Mobile Nav Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-50 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end">
          <div className="w-3/4 max-w-xs bg-white h-full p-6 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-slate-800 font-bold text-sm tracking-tight">Navigation</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                      currentPage === item.id
                        ? "text-sky-700 bg-sky-50 font-semibold"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}

                <div className="pt-4 border-t border-slate-100 mt-2">
                  <button
                    onClick={() => handleNavClick("doctors-admin")}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs font-mono font-bold text-slate-400 hover:text-sky-600 bg-slate-50 hover:bg-sky-50"
                  >
                    🏥 Staff Portal (Admin Panel)
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-100">
              <p className="text-[10px] text-slate-400">Emergency 24x7 Assistance</p>
              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-2.5 rounded-lg text-xs"
              >
                <Phone className="w-4 h-4" /> Call Urgent Desk
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
