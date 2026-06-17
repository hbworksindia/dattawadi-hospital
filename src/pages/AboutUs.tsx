import { HOSPITAL_INFO, VISUAL_ASSETS } from "../data/hospitalData";
import { Compass, Eye, ShieldCheck, Milestone, Sparkles, Building, UserCheck } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      title: "Clinical Accuracy",
      desc: "Delivering diagnoses backed by empirical research and modern diagnostic precision.",
      icon: ShieldCheck,
      bg: "bg-sky-50 text-sky-600"
    },
    {
      title: "Compassionate Support",
      desc: "Recognizing that medical restoration requires comfort, empathy, and transparent communication.",
      icon: Compass,
      bg: "bg-blue-50 text-blue-600"
    },
    {
      title: "Ethical Healthcare",
      desc: "No unnecessary investigation protocols, transparent pricing, and direct patient-centric ethics.",
      icon: Eye,
      bg: "bg-indigo-50 text-indigo-600"
    }
  ];

  const milestones = [
    {
      year: "2015",
      title: "Clinical Foundation In Nere",
      desc: "Inception as a dedicated modern outpatient emergency clinic to support immediate family health care."
    },
    {
      year: "2018",
      title: "Multispeciality Expansion",
      desc: "Integrated specialized obstetrics, neonatology, and full-range pharmacy wing services on site."
    },
    {
      year: "2021",
      title: "Diagnostic Infrastructure Upgrade",
      desc: "Installed high-frequency ultrasound systems, automatic biochemistry analyzers, and modern cardiac telemetry."
    },
    {
      year: "2024",
      title: "Leading Trusted Portal Status",
      desc: "Recognized as the primary healthcare partner for Nere and adjoining municipal subdivisions of Pimpri-Chinchwad."
    }
  ];

  const corePillars = [
    {
      title: "Modern Equipment",
      desc: "We continuously reinvest in standard diagnostic and clinical systems to guarantee minimum latency in reports and maximum accuracy.",
      icon: Sparkles
    },
    {
      title: "Experienced Staff",
      desc: "Our supportive nursing team and ward consultants are trained specifically under emergency trauma and golden-hour care matrices.",
      icon: UserCheck
    },
    {
      title: "Healthcare Excellence",
      desc: "We strictly adopt standard WHO sterilization manuals and dynamic patient safety guidelines to construct a clean healing space.",
      icon: Building
    }
  ];

  return (
    <div className="w-full">
      
      {/* Page Title Header Banner */}
      <section className="bg-slate-900 py-16 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Our Profile</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">About Our Multispeciality Hospital</h1>
          <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Quality medical guidelines, ethical care, and certified practitioner expertise combined perfectly under one structure.
          </p>
        </div>
      </section>

      {/* Hospital Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1.5">
              <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">The Genesis</span>
              <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-950 tracking-tight">
                Our Story: Compassion Meets Medical Integrity
              </h2>
              <div className="h-1 w-12 bg-sky-500 rounded"></div>
            </div>
            
            <p className="text-slate-650 text-xs leading-relaxed">
              Dattawadi Multispeciality Hospital was founded in Pimpri-Chinchwad to address a key clinical void: the necessity of quick, high-end private medical support in suburban neighborhoods without requiring complex long travel distances. 
            </p>
            <p className="text-slate-650 text-xs leading-relaxed">
              We operate under a simple principle: every family deserves dedicated, highly qualified specialist attention under a clean, stress-free clinical environment. What started as a focused outpatient care platform has transitioned dynamically into a full-range medical center, hosting cardiology support, pediatric wards, maternity suites, and 24/7 trauma emergency check-desks.
            </p>
            
            {/* Philosophical Statement */}
            <div className="border-l-4 border-sky-500 pl-4 bg-sky-50/45 py-3 rounded-r-lg">
              <p className="text-slate-800 font-medium text-xs italic leading-relaxed">
                "We do not treat diseases; we support human recovery. We believe in providing optimal transparency in clinical choices, and ensuring your families leave here healthy and satisfied."
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-100">
              <img
                src={VISUAL_ASSETS.aboutImg}
                alt="Dattawadi Multispeciality Hospital workspace overview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Mission, Vision, and Values Block */}
      <section className="py-20 bg-slate-50 border-y border-slate-105">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Mission */}
            <div className="bg-white p-8 rounded-2xl border border-slate-150/70 shadow-xs space-y-4">
              <span className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-sm">
                M
              </span>
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
                Our Mission & Patient Philosophy
              </h3>
              <p className="text-slate-550 text-xs leading-relaxed">
                To offer high-quality medical answers customized uniquely for average families. We integrate veteran clinical experience, HEPA-sterile consulting corridors, and dedicated diagnostics to protect and restore physical health with optimal compassionate cost metrics.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-8 rounded-2xl border border-slate-150/70 shadow-xs space-y-4">
              <span className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold text-sm">
                V
              </span>
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">
                Our Vision for Dattawadi & Beyond
              </h3>
              <p className="text-slate-550 text-xs leading-relaxed">
                To establish Dattawadi Multispeciality Hospital as the premier suburban clinical gold standard of Maharashtra. We envision a future where top-tier intensive cardiology, neonatological care, and diabetic telemetry are immediately accessible in every local block.
              </p>
            </div>
          </div>

          {/* Three core ethics cards */}
          <div className="space-y-8">
            <h3 className="text-center font-extrabold text-slate-900 text-xs uppercase tracking-widest">
              Our Core Clinical Value Matrix
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 flex flex-col gap-3.5">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${v.bg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-900 text-xs tracking-wide uppercase">{v.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-normal">{v.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Standard Core Pillars & Healthcare Excellence */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">Our Standards</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">The Three Pillars of Dattawadi</h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {corePillars.map((pillar, i) => {
              const IconComp = pillar.icon;
              return (
                <div key={i} className="bg-slate-50/50 rounded-2xl p-6 border border-slate-150/70 space-y-3.5">
                  <div className="h-10 w-10 bg-sky-600 rounded-xl text-white flex items-center justify-center">
                    <IconComp className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xs tracking-wider uppercase">{pillar.title}</h3>
                  <p className="text-slate-550 text-[11px] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Timeline Milestones Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-105">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          
          <div className="text-center space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">Our Timeline</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Milestones of Trusted Support</h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
          </div>

          <div className="relative border-l border-slate-250 ml-4 md:ml-32 space-y-12">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Year Badge left aligned on desktop */}
                <div className="hidden md:block absolute right-full mr-12 text-right top-0 mt-1">
                  <span className="text-slate-400 font-bold text-xs uppercase">Since</span>
                  <span className="block font-sans font-black text-slate-900 text-lg leading-none mt-1">
                    {milestone.year}
                  </span>
                </div>

                {/* Mobile specific block or marker */}
                <span className="absolute left-0 top-1.5 -ml-[5px] h-2.5 w-2.5 rounded-full bg-sky-500 ring-4 ring-sky-50 transition-all group-hover:bg-sky-600 group-hover:scale-110"></span>
                
                <div className="space-y-1.5">
                  <span className="inline-block md:hidden text-[10px] font-bold text-sky-600 mb-0.5 uppercase tracking-widest">
                    {milestone.year}
                  </span>
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm tracking-wide uppercase">
                    {milestone.title}
                  </h3>
                  <p className="text-slate-550 text-[11px] leading-relaxed max-w-2xl">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Hospital Gallery Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">Hospital Spaces</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Premium Clinic Visuals</h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[VISUAL_ASSETS.gallery1, VISUAL_ASSETS.gallery2, VISUAL_ASSETS.gallery3, VISUAL_ASSETS.gallery4].map((img, i) => (
              <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xs border border-slate-100 hover:scale-[1.01] transition-all group">
                <img
                  src={img}
                  alt={`Hospital diagnostic space ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
