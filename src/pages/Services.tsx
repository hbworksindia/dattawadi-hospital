import { HOSPITAL_SERVICES, HOSPITAL_INFO } from "../data/hospitalData";
import { 
  Stethoscope, HeartPulse, ShieldAlert, FileCheck, 
  Activity, Cpu, Venus, Baby, UserCheck, ShieldCheck, 
  ArrowRight, Check, Sparkles 
} from "lucide-react";

interface ServicesProps {
  setCurrentPage: (page: string) => void;
}

export default function Services({ setCurrentPage }: ServicesProps) {
  
  // Dynamic mapping technique for Lucide icons safely
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Stethoscope":
        return <Stethoscope className="w-5.5 h-5.5" />;
      case "HeartPulse":
        return <HeartPulse className="w-5.5 h-5.5" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-5.5 h-5.5" />;
      case "FileCheck":
        return <FileCheck className="w-5.5 h-5.5" />;
      case "Activity":
        return <Activity className="w-5.5 h-5.5" />;
      case "Cpu":
        return <Cpu className="w-5.5 h-5.5" />;
      case "Venus":
        return <Venus className="w-5.5 h-5.5" />;
      case "Baby":
        return <Baby className="w-5.5 h-5.5" />;
      case "UserCheck":
        return <UserCheck className="w-5.5 h-5.5" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5.5 h-5.5" />;
      default:
        return <Stethoscope className="w-5.5 h-5.5" />;
    }
  };

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      
      {/* Services banner background */}
      <section className="bg-slate-900 py-16 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Our Capabilities</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">Our Speciality Healthcare Services</h1>
          <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Professional preventive diagnostics and specialized therapeutic protocols under Dattawadi municipal regulations.
          </p>
        </div>
      </section>

      {/* Services Portfolio Grid */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">Medical spectrum</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Specialities Engineered for Families</h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
          </div>

          {/* Grid list of services */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {HOSPITAL_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-150/70 shadow-xs hover:shadow-lg transition-all duration-300 p-6 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  
                  {/* Top line with dynamic icon and category tags */}
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[9px] font-bold tracking-widest bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1 rounded-md uppercase border border-slate-200">
                      {service.category} Speciality
                    </span>
                  </div>

                  {/* Text copy */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-extrabold text-slate-900 text-sm sm:text-base uppercase tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed">
                      {service.longDesc}
                    </p>
                  </div>

                  {/* Highlights benefits */}
                  <div className="space-y-2 pt-2 border-t border-slate-50">
                    <p className="text-[10px] font-extrabold uppercase text-slate-800 tracking-wider">
                      Key Clinical Advantages
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-655">
                      {service.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-1.5 leading-normal">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Grid CTAs */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <a
                    href={`https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=Hello%20Dattawadi%20Multispeciality%20Hospital%2C%20I%20wish%2520to%20consult%20regarding%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-705 border border-emerald-100 text-[11px] font-bold px-4 py-2.5 rounded-lg text-center transition-colors flex items-center justify-center gap-1.5"
                  >
                    Quick WhatsApp Booking
                  </a>
                  
                  <button
                    onClick={() => handleNavClick("appointment")}
                    className="bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold px-5 py-2.5 rounded-lg text-center transition-all hover:scale-[1.01]"
                  >
                    Book On Portal Now
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Trust reassurance banner */}
      <section className="bg-white py-20 border-t border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="h-10 w-10 bg-sky-50 rounded-full flex items-center justify-center mx-auto text-sky-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Need a Personalized Preventive Health Solution?</h2>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Every clinical evaluation checklist can be customized to align perfectly with your background, pre-existing history, and genetic profiles. Reach our help desk dynamically today.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleNavClick("contact")}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-6 py-3 rounded-lg"
            >
              Contact Our Desk
            </button>
            <a
              href={`tel:${HOSPITAL_INFO.phone}`}
              className="bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-100 text-xs font-semibold px-6 py-3 rounded-lg flex items-center gap-1"
            >
              Consultant Helpline
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
