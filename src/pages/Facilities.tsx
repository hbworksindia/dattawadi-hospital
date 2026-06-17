import { HOSPITAL_FACILITIES } from "../data/hospitalData";
import { 
  DoorOpen, Armchair, Pill, Microscope, Ambulance, 
  Sparkles, CheckCircle, FlameKindling, ShieldAlert, Heart, ClipboardList 
} from "lucide-react";

export default function Facilities() {
  
  // Safe icon router
  const getIcon = (name: string) => {
    switch (name) {
      case "DoorOpen":
        return <DoorOpen className="w-5.5 h-5.5 text-sky-600" />;
      case "Armchair":
        return <Armchair className="w-5.5 h-5.5 text-blue-600" />;
      case "Pill":
        return <Pill className="w-5.5 h-5.5 text-indigo-600" />;
      case "Microscope":
        return <Microscope className="w-5.5 h-5.5 text-violet-600" />;
      case "Ambulance":
        return <Ambulance className="w-5.5 h-5.5 text-red-650" />;
      default:
        return <DoorOpen className="w-5.5 h-5.5 text-sky-600" />;
    }
  };

  const amenities = [
    { title: "Heated Sterilized Air flow", desc: "Equipped with advanced multi-zone laminar air-flow HEPA filters." },
    { title: "Priority Senior Elevators", desc: "Dedicated mobility lifts and ramps designed for comfortable physical accessibility." },
    { title: "Constant Grid Backup", desc: "Dual backup power generators ensuring un-interrupted diagnostics." },
    { title: "Cold Purified Water Hubs", desc: "Regular high-quality UV-filtration water systems active at waiting lounges." }
  ];

  return (
    <div className="w-full">
      
      {/* Title banner */}
      <section className="bg-slate-900 py-16 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Our Environment</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">Our Modern Facilities & Infrastructure</h1>
          <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Take a professional visual tour through our advanced consultation rooms, diagnostics wing, emergency assistance systems, and patient waiting environments.
          </p>
        </div>
      </section>

      {/* Facilities Showcase Portfolio Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">Clinical Spaces</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Designed For Swift Diagnostic & Safety</h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
            <p className="text-slate-550 text-xs leading-relaxed">
              Every section at Dattawadi Multispeciality Hospital has been built with the highest sanitary boundaries to support comfortable recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HOSPITAL_FACILITIES.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl overflow-hidden shadow-xs border border-slate-150/70 hover:shadow-lg transition-all duration-300 flex flex-col group"
              >
                {/* Visual Cover image aspect photo */}
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100 relative">
                  <img
                    src={fac.imageUrl}
                    alt={fac.title}
                    className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-103"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 h-9 w-9 bg-white/95 backdrop-blur-sm rounded-lg flex items-center justify-center shadow">
                    {getIcon(fac.iconName)}
                  </div>
                </div>

                {/* Info summary */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-sans font-bold text-slate-900 text-xs uppercase tracking-wide">
                      {fac.title}
                    </h3>
                    <p className="text-slate-500 text-[11px] leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                  
                  {/* Small tag status */}
                  <div className="pt-3 border-t border-slate-50 flex items-center gap-1.5 text-[10px] text-emerald-650 font-bold uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                    Fully Operational & Certified
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Comfort highlights & safety parameters */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block font-mono">Continuous Quality</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Comfortable Healing Environment</h2>
            <p className="text-slate-600 text-xs leading-relaxed">
              Medical restoration requires peaceful focus, and that is why our administrative protocols maintain highly structured sanitary and environment parameters:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {amenities.map((item, idx) => (
                <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                  <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-sky-500" />
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="bg-gradient-to-br from-sky-50 to-indigo-50 border border-sky-100/60 rounded-2xl p-6 md:p-8 space-y-6">
              <div className="h-11 w-11 bg-white rounded-xl shadow-xs flex items-center justify-center">
                <Heart className="w-5.5 h-5.5 text-sky-600" />
              </div>
              <div className="space-y-2">
                <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Sterilization Protocols</h3>
                <p className="text-slate-550 text-[11px] leading-relaxed">
                  We adopt state-of-the-art chemical decontamination, periodic autoclave cycles, and verified hand washing tracking metrics similar to metro multi-speciality complexes.
                </p>
              </div>
              <ul className="space-y-2 text-[11px] font-sans text-slate-750">
                <li className="flex items-center gap-2">✔ Air purification sweeps every 45 mins.</li>
                <li className="flex items-center gap-2">✔ High hygiene standards on physical touchpoints.</li>
                <li className="flex items-center gap-2">✔ Rigorously audited clinical waste control systems.</li>
              </ul>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
