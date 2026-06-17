import { HOSPITAL_INFO, VISUAL_ASSETS, HOSPITAL_SERVICES, TESTIMONIALS, FREQUENT_QUESTIONS } from "../data/hospitalData";
import { Phone, CalendarCheck, ShieldAlert, Award, Sparkles, HandCoins, HeartHandshake, Ambulance, ClipboardCheck, ArrowRight, Star, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { useState } from "react";

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const stats = [
    { value: "15+", label: "Expert Consultants" },
    { value: "24/7", label: "Trauma Emergency" },
    { value: "10,000+", label: "Healed Families" },
    { value: "100%", label: "Compassionate Care" }
  ];

  const highlights = [
    {
      title: "Experienced Doctors",
      desc: "Our board-certified medical professionals bring extensive experience from premier healthcare systems.",
      icon: Award,
      color: "text-sky-500 bg-sky-50"
    },
    {
      title: "Modern Facilities",
      desc: "State-of-the-art diagnostics, modular consulting chambers, and standardized sterile environments.",
      icon: Sparkles,
      color: "text-blue-500 bg-blue-50"
    },
    {
      title: "Affordable Treatment",
      desc: "Transparent invoicing with absolutely no hidden charges, making standard medical care accessible.",
      icon: HandCoins,
      color: "text-indigo-500 bg-indigo-50"
    },
    {
      title: "Patient-Centered Care",
      desc: "Every recovery guideline is customized uniquely around family, physical comfort and safety.",
      icon: HeartHandshake,
      color: "text-emerald-500 bg-emerald-50"
    },
    {
      title: "Emergency Support",
      desc: "Fully equipped rapid-response emergency bay prepared for life-saving stabilizing actions 24/7.",
      icon: Ambulance,
      color: "text-red-500 bg-red-50"
    },
    {
      title: "Trusted Healthcare",
      desc: "Widely regarded as the dependable medical first choice in Nere and greater Pimpri-Chinchwad municipal.",
      icon: ClipboardCheck,
      color: "text-teal-500 bg-teal-50"
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Prepares the beautiful custom map URL using standard embed format pointing to the user's specific location in Dattawadi, Pimpri Chinchwad
  const mapIframeUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.252069255866!2d73.7101563!3d18.6527188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2f50ebd4c45b9%3A0xe541705b637be5cd!2sDattawadi%20Multispeciality%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

  return (
    <div className="w-full relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-900 overflow-hidden py-20 lg:py-32">
        {/* Background Image with optimized dark overlays for modern premium contrast */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src={VISUAL_ASSETS.heroBg}
            alt="Premium Private Hospital Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Intro */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-500/10 border border-sky-500/30 text-xs text-sky-400 font-semibold uppercase tracking-wider rounded-full">
              ⚕️ {HOSPITAL_INFO.tagline}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-white tracking-tight leading-tight">
              Dattawadi Multispeciality Hospital
              <span className="block text-sky-450 mt-1 font-sans font-medium text-xl sm:text-2xl lg:text-3xl">
                Trusted Multispeciality Healthcare for Your Family
              </span>
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
              Providing premier medical care with experienced senior consultants, sophisticated diagnostic units, and patient-first healthcare programs in Pimpri-Chinchwad, Maharashtra.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => handleNavClick("appointment")}
                className="bg-sky-650 hover:bg-sky-700 text-white text-xs font-semibold px-6 py-3 rounded-lg shadow-lg shadow-sky-950/40 flex items-center gap-2 transition-all hover:scale-[1.02]"
              >
                <CalendarCheck className="w-4.5 h-4.5" /> Book Appointment
              </button>
              <a
                href={`tel:${HOSPITAL_INFO.phone}`}
                className="bg-slate-800 hover:bg-slate-750 text-white border border-slate-700 hover:border-slate-600 text-xs font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-all"
              >
                <Phone className="w-4.5 h-4.5 text-sky-400" /> Call Now
              </a>
            </div>
          </div>

          {/* Hero Right: Fast-response emergency assistance banner */}
          <div className="lg:col-span-5">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-slate-100 flex flex-col justify-between space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="h-10 w-10 rounded-lg bg-red-105 text-red-600 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">URGENT HELP LINE</h3>
                  <p className="text-[10px] text-slate-500">Fast stabilization & golden hour response</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-slate-700 text-xs font-medium leading-relaxed">
                  Call our emergency medical response team immediately for respiratory, pediatric or critical wellness needs:
                </p>
                <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-center">
                  <a
                    href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                    className="text-red-700 font-extrabold text-lg sm:text-xl md:text-2xl tracking-wide flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5 animate-bounce text-red-650" />
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                  <p className="text-[9px] text-red-600 font-semibold uppercase mt-1 tracking-wider">
                    24 Hours Active Emergency Support
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-600 pt-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">✓</span> Near Mangerbuva Chowk
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">✓</span> Pharmacy Supply 24x7
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">✓</span> Pathology Lab Available
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-500 font-bold">✓</span> Clean Air HEPA Filter
                </div>
              </div>

              <button
                onClick={() => handleNavClick("contact")}
                className="w-full text-center bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold py-2.5 rounded-lg transition-colors"
              >
                Driving directions & Contact
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. VALUE STATS BOARD */}
      <section className="-mt-6 relative z-20 max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-xl border border-slate-100 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-100 overflow-hidden">
          {stats.map((stat, i) => (
            <div key={i} className="p-5 text-center flex flex-col justify-center items-center">
              <span className="text-2xl md:text-3xl font-extrabold text-sky-600 font-sans tracking-tight">
                {stat.value}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE US (CARDS) */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-sky-600 font-bold uppercase text-[11px] tracking-widest block">
              Patient First Philosophy
            </span>
            <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
              Why Pimpri-Chinchwad Families Trust Us
            </h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xl mx-auto">
              Our clinical methodologies combine cutting-edge infrastructure and patient-centered protocols, designed to support comfort, fast recovery and mental peace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-sky-100 hover:shadow-lg transition-all duration-300 flex flex-col gap-4 group"
                >
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                    <IconComp className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-slate-900 text-xs tracking-wide uppercase">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. SERVICES PREVIEW LIST */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1.5">
              <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">
                Comprehensive Care Spectrum
              </span>
              <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
                Speciality Medical Offerings
              </h2>
              <p className="text-slate-500 text-xs">
                Quality diagnostics, dynamic healthcare programs, and physical support.
              </p>
            </div>
            <button
              onClick={() => handleNavClick("services")}
              className="text-sky-600 hover:text-sky-800 font-semibold text-xs flex items-center gap-1.5 shrink-0 transition-all hover:translate-x-1"
            >
              See All Services ({HOSPITAL_SERVICES.length}) <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 6 Grid items previewing key services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOSPITAL_SERVICES.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="p-6 bg-white border border-slate-100 rounded-2xl hover:shadow-lg transition-all duration-300 flex flex-col justify-between gap-6 group"
              >
                <div className="space-y-4">
                  {/* Subtle vector badge */}
                  <span className="inline-flex items-center text-[10px] font-bold text-sky-600 tracking-wider bg-sky-50 px-2 py-0.5 rounded uppercase">
                    {service.category}
                  </span>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-slate-900 text-xs tracking-wider uppercase">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-50 flex items-center justify-between">
                  <button
                    onClick={() => handleNavClick("services")}
                    className="text-slate-900 text-[11px] font-bold group-hover:text-sky-600 transition-colors flex items-center gap-1"
                  >
                    Medical Benefits <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleNavClick("appointment")}
                    className="text-sky-600 hover:text-sky-700 text-[11px]"
                  >
                    Quick Book
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. ABOUT HOSPITAL INTRO */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Cover grid representing modern healthcare workspace */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={VISUAL_ASSETS.aboutImg}
                alt="Dattawadi multispeciality corporate physical layout"
                className="w-full h-full object-cover shrink-0"
              />
            </div>
            {/* Overlay tag */}
            <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-xl border border-slate-100 max-w-[200px]">
              <span className="text-sky-600 font-extrabold text-2xl font-sans leading-none block">24/7</span>
              <span className="text-[10px] text-slate-550 uppercase font-bold tracking-wider mt-1 block">
                Continuous Active Medical Supervision
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-sky-600 font-bold uppercase text-[11px] tracking-widest block">
              Established Excellence
            </span>
            <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-900 tracking-tight leading-tight">
              A ₹50+ Crore Medical Brand Quality In Your Local Vicinity
            </h2>
            <div className="h-1 w-12 bg-sky-500 rounded"></div>
            <p className="text-slate-600 text-xs leading-relaxed">
              Dattawadi Multispeciality Hospital stands as a modern, premium diagnostic and healing infrastructure. We bring medical protocols comparable to metropolitan corporate hospital clusters, designed to offer maximum safety, clarity and affordable comfort.
            </p>
            <div className="space-y-3.5 text-xs text-slate-700">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-sky-500 shrink-0"></span>
                <span>Highly trained senior specialist medical clinicians for personalized review.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-sky-500 shrink-0"></span>
                <span>Equipped consultation rooms, high-capacity diagnosis suites, on-premise pharmacy.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-sky-500 shrink-0"></span>
                <span>Rigid medical sterilization parameters following international guidelines.</span>
              </div>
            </div>
            <div className="pt-2 flex gap-4">
              <button
                onClick={() => handleNavClick("about")}
                className="bg-white border border-slate-200 hover:border-sky-300 hover:text-sky-700 text-slate-800 text-xs font-semibold px-5 py-2.5 rounded-lg transition-all"
              >
                Our Complete Story
              </button>
              <button
                onClick={() => handleNavClick("doctors")}
                className="text-sky-600 hover:text-sky-800 font-semibold text-xs flex items-center gap-1"
              >
                Meet the Doctors <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. GOOGLE REVIEWS SUMMARY (TRUST BUILDER) */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold text-lg select-none uppercase">
                G
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 text-xs sm:text-sm">Google Maps Reviews</span>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <Star className="w-3.5 h-3.5 fill-current font-bold" />
                  </div>
                </div>
                <p className="text-[11px] text-slate-550 mt-1">
                  Dattawadi Multispeciality Hospital • Highly Rated by Nere & Pimpri residents
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center md:text-right shrink-0">
                <p className="text-base font-extrabold text-slate-900">4.9 / 5.0 Star</p>
                <p className="text-[10px] text-slate-500">Based on authentic local reviews</p>
              </div>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border hover:bg-slate-50 text-slate-700 text-xs font-semibold px-4.5 py-2.5 rounded-lg shadow-xs flex items-center gap-2 transition-all"
              >
                View on Google Map
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 7. VERIFIED PATIENT CLINICAL TESTIMONIALS */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[11px] tracking-widest block">
              Patient Feedback
            </span>
            <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
              Real Stories of Compassionate Healing
            </h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
          </div>

          {/* Testimonial slider / Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-700 text-xs font-bold leading-none">
                      {review.initials}
                    </span>
                    <div className="flex gap-0.5 text-amber-500">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-[11px] italic text-slate-650 leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-50 space-y-1">
                  <p className="text-slate-900 font-bold text-xs">{review.patientName}</p>
                  <p className="text-[9px] text-sky-600 font-semibold uppercase tracking-wider">
                    {review.diseaseTreated}
                  </p>
                  <p className="text-[9px] text-slate-400">{review.date}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. INTERACTIVE FAQ SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          
          <div className="text-center space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[11px] tracking-widest block">
              Patient Support
            </span>
            <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
          </div>

          <div className="space-y-4">
            {FREQUENT_QUESTIONS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-slate-250/70 rounded-xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-semibold text-slate-800 text-xs sm:text-sm">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4.5 h-4.5 text-sky-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4.5 h-4.5 text-slate-400 shrink-0" />
                    )}
                  </button>
                  
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-550 leading-relaxed border-t border-slate-50 bg-slate-50/20">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. THE GOOGLE MAP & LOCATION CARD */}
      <section className="w-full relative border-t border-slate-150">
        
        {/* Absolute location card on desktop, stacks on mobile */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location info col */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-6">
            <div className="space-y-1">
              <span className="text-sky-600 font-bold uppercase text-[11px] tracking-widest block">
                Find Our Facility
              </span>
              <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">
                Our Physical Location
              </h2>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-4">
              <p className="text-slate-700 text-xs leading-relaxed font-sans">
                Excellent medical facility situated near Mangerbuva Chowk with robust road connectivity and ample clinical parking options.
              </p>
              
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4.5 h-4.5 text-sky-600 shrink-0 mt-0.5" />
                  <span>
                    Near Mangerbuva Chowk,<br />
                    Nere Dattawadi Nere, Dattawadi,<br />
                    Pimpri-Chinchwad, Maharashtra 411033
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4.5 h-4.5 text-sky-600 shrink-0" />
                  <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-sky-700 font-semibold text-slate-800">
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg text-center flex-1 transition-all"
                >
                  Retrieve Best Route
                </a>
                <button
                  onClick={() => handleNavClick("contact")}
                  className="bg-white border border-slate-200 hover:bg-slate-55 text-slate-700 font-semibold text-xs px-4 py-2.5 rounded-lg text-center"
                >
                  Contact Form
                </button>
              </div>
            </div>
          </div>

          {/* Map iframe embed col */}
          <div className="lg:col-span-8 min-h-[300px] lg:min-h-0 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group">
            <iframe
              src={mapIframeUrl}
              className="w-full h-full min-h-[350px] border-0 outline-none"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dattawadi Multispeciality Hospital Location Map"
            ></iframe>
          </div>

        </div>
      </section>

      {/* 10. PRE-FOOTER APPOINTMENT CALL-TO-ACTION */}
      <section className="bg-sky-600 py-16 text-white text-center sm:text-left relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-sans font-extrabold tracking-tight">
              Ready to Consulting Expert Physician ?
            </h2>
            <p className="text-sky-100 text-xs sm:text-sm">
              Do not let medical queries wait. Schedule your safe personal clinical consult today on WhatsApp or by placing an authentic phone call.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <button
              onClick={() => handleNavClick("appointment")}
              className="bg-white text-sky-700 hover:bg-sky-50 text-xs font-bold px-6 py-3 rounded-lg shadow-lg shadow-sky-900/10 transition-all hover:scale-105"
            >
              Book My Slots On Portal
            </button>
            <a
              href={`https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=Hello%2C%20I%20want%20to%20book%20an%20appointment%20with%20Dattawadi%20Multispeciality%20Hospital.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-555 hover:bg-emerald-600 text-white text-xs font-bold px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg transition-all border border-emerald-400"
            >
              Book via WhatsApp
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
