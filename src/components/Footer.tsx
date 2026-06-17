import { HOSPITAL_INFO } from "../data/hospitalData";
import { Phone, Mail, MapPin, Activity, HelpCircle, Shield, FileText } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-350 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand & Identity Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("home")}>
            <div className="h-9 w-9 rounded-lg bg-sky-500 flex items-center justify-center text-white">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-sans font-bold text-white text-base tracking-tight leading-none block">
                Dattawadi
              </span>
              <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-sky-400">
                Multispeciality Hospital
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed font-sans max-w-sm">
            Trusted healthcare with experienced medical specialists. Providing highest-quality preventive, clinical, and trauma care programs for Pimpri-Chinchwad and adjoining local sectors.
          </p>
          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-950/50 border border-red-900/60 text-[10px] text-red-400 font-bold tracking-wider uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
              Emergency Operational (24/7)
            </span>
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest border-l-2 border-sky-500 pl-2">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => handleNavClick("home")} className="text-slate-400 hover:text-sky-400 transition-colors">
                Home Portfolio
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("about")} className="text-slate-400 hover:text-sky-400 transition-colors">
                Our Healthcare Story
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("services")} className="text-slate-400 hover:text-sky-400 transition-colors">
                Speciality Medical Services
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("doctors")} className="text-slate-400 hover:text-sky-400 transition-colors">
                Our Qualified Doctors
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("facilities")} className="text-slate-400 hover:text-sky-400 transition-colors">
                Modern Hospital Facilities
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("appointment")} className="text-slate-400 hover:text-sky-400 font-semibold transition-colors">
                Book Consultation
              </button>
            </li>
          </ul>
        </div>

        {/* Core Services Section */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest border-l-2 border-sky-500 pl-2">
            Medical Specialities
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li>
              <button onClick={() => handleNavClick("services")} className="hover:text-sky-400 transition-colors text-left">
                General Medicine
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("services")} className="hover:text-sky-400 transition-colors text-left">
                Emergency & Trauma Unit
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("services")} className="hover:text-sky-400 transition-colors text-left">
                Women's Maternal Care
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("services")} className="hover:text-sky-400 transition-colors text-left">
                Diabetes Specialist Clinic
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("services")} className="hover:text-sky-400 transition-colors text-left">
                Pediatric & Newborn Health
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("services")} className="hover:text-sky-400 transition-colors text-left">
                Preventive Wellness packages
              </button>
            </li>
          </ul>
        </div>

        {/* Essential Contact Details */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest border-l-2 border-sky-500 pl-2">
            Address & Contact
          </h4>
          <ul className="space-y-3.5 text-xs font-sans text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <span>
                Near Mangerbuva Chowk,<br />
                Nere Dattawadi Nere, Dattawadi,<br />
                Pimpri-Chinchwad, Maharashtra 411033
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sky-500 shrink-0" />
              <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-white transition-colors">
                {HOSPITAL_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-sky-500 shrink-0" />
              <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-white transition-colors">
                {HOSPITAL_INFO.email}
              </a>
            </li>
          </ul>

          {/* Social Icons & Interactive redirects */}
          <div className="flex gap-3 pt-2">
            {/* Google Map redirect */}
            <a 
              href={HOSPITAL_INFO.googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white p-2 rounded-lg transition-all"
              title="Locate Us on Google Maps"
            >
              <MapPin className="w-4 h-4" />
            </a>

            {/* Emergency Hotline direct dial */}
            <a 
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`} 
              className="bg-slate-800 hover:bg-red-650 text-slate-300 hover:text-white p-2 rounded-lg transition-all"
              title="Direct Urgent Help Desk Dial"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Corporate Dividers & Legal and Privacy parameters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-xs">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-[11px] font-sans">
            © {new Date().getFullYear()} Dattawadi Multispeciality Hospital. All rights reserved. Registered Clinical Establishment, Pimpri-Chinchwad municipal guidelines.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-slate-500">
            <button onClick={() => handleNavClick("privacy")} className="hover:text-slate-300 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Privacy Policy
            </button>
            <button onClick={() => handleNavClick("terms")} className="hover:text-slate-300 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" /> Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
