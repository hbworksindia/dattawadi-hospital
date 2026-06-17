import { useState, useEffect } from "react";
import { INITIAL_DOCTORS, HOSPITAL_INFO } from "../data/hospitalData";
import { Doctor } from "../types";
import { Award, Clock, Calendar, CheckCircle, Smartphone } from "lucide-react";

interface DoctorsProps {
  setCurrentPage: (page: string) => void;
}

export default function Doctors({ setCurrentPage }: DoctorsProps) {
  const [doctorsList, setDoctorsList] = useState<Doctor[]>([]);

  useEffect(() => {
    // Pull from localStorage if the user has customized details via Admin Staff panel
    const stored = localStorage.getItem("hospital_doctors");
    if (stored) {
      try {
        setDoctorsList(JSON.parse(stored));
      } catch (e) {
        setDoctorsList(INITIAL_DOCTORS);
      }
    } else {
      setDoctorsList(INITIAL_DOCTORS);
      localStorage.setItem("hospital_doctors", JSON.stringify(INITIAL_DOCTORS));
    }
  }, []);

  const handleBookClick = (doctorName: string) => {
    // Save chosen doctor to local context to pre-select it inside the appointment page
    localStorage.setItem("preselected_doctor", doctorName);
    setCurrentPage("appointment");
    window.location.hash = "#/appointment";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      
      {/* Title block */}
      <section className="bg-slate-900 py-16 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Our Clinical Board</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">Our Qualified Senior Consultants</h1>
          <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Leading board-certified medical experts dedicated to your physical restoration and safe care protocols.
          </p>
        </div>
      </section>

      {/* Main doctor profile roster */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block">Medical Board</span>
            <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Expert Clinicians On Active Rotation</h2>
            <div className="h-1 w-12 bg-sky-500 mx-auto rounded"></div>
            <p className="text-slate-550 text-xs">
              Scroll profiles below to study specialists, physical timings, and book customized consult slots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {doctorsList.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-150 shadow-xs hover:shadow-md transition-all duration-300 p-6 flex flex-col md:flex-row gap-6 items-stretch"
              >
                {/* Image Placeholder */}
                <div className="w-full md:w-2/5 shrink-0 relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-100 shadow-sm">
                  <img
                    src={doc.imageUrl}
                    alt={doc.name}
                    className="w-full h-full object-cover grayscale-[15%] transition-transform duration-350 hover:scale-105"
                    loading="lazy"
                  />
                  {doc.isAvailableToday && (
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-emerald-500/90 text-[9px] uppercase tracking-wider font-extrabold text-white px-2 py-1 rounded shadow">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>
                      On Duty Today
                    </span>
                  )}
                </div>

                {/* Right profile info details column */}
                <div className="flex-1 flex flex-col justify-between pt-2">
                  <div className="space-y-4">
                    
                    <div className="space-y-1">
                      <h3 className="font-sans font-extrabold text-slate-900 text-sm sm:text-base tracking-wide uppercase leading-snug">
                        {doc.name}
                      </h3>
                      <p className="text-sky-700 text-xs font-semibold">
                        {doc.qualification}
                      </p>
                      <span className="inline-block text-[10px] font-bold text-slate-500 tracking-wide uppercase bg-slate-100 px-2 py-0.5 mt-1 rounded border border-slate-205">
                        {doc.specialization} • {doc.experience} Experience
                      </span>
                    </div>

                    {doc.about && (
                      <p className="text-slate-550 text-[11px] leading-relaxed line-clamp-3">
                        {doc.about}
                      </p>
                    )}

                    {/* Duty details */}
                    <div className="space-y-1.5 pt-3 border-t border-slate-100">
                      <p className="text-[10px] font-bold uppercase text-slate-800 tracking-wider flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-sky-500" />
                        Duty Hours & Rotations
                      </p>
                      <p className="text-slate-600 text-[11px]">
                        {doc.timing}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1 text-[9px] font-bold">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
                          const isActive = doc.days.includes(day);
                          return (
                            <span
                              key={day}
                              className={`px-1.5 py-0.5 rounded border ${
                                isActive
                                  ? "text-sky-750 bg-sky-50/70 border-sky-100"
                                  : "text-slate-300 bg-slate-50/50 border-slate-100"
                              }`}
                            >
                              {day}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Booking actions */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <button
                      onClick={() => handleBookClick(doc.name)}
                      className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold py-2 px-4 rounded-lg text-center transition-colors flex-1"
                    >
                      Book Consultation
                    </button>
                    <a
                      href={`https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=Hello%20Dattawadi%20Multispeciality%20Hospital%2C%20I%20want%20to%20place%2520an%20appointment%20with%20${encodeURIComponent(doc.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-705 text-xs font-bold py-2 px-3 rounded-lg text-center transition-colors flex items-center justify-center gap-1 shrink-0"
                    >
                      WhatsApp
                    </a>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Administrative CTA block */}
      <section className="bg-white py-16 text-center border-t border-slate-150">
        <div className="max-w-xl mx-auto px-4 space-y-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">Hospital Administration</span>
          <h2 className="text-xl font-sans font-extrabold text-slate-900 tracking-tight">Need to Update Doctor Timings and Rotations?</h2>
          <p className="text-slate-500 text-xs">
            Qualified clinicians or timing plans can be added dynamically, edited, or modified directly using our internal administrative staff panel simulator.
          </p>
          <button
            onClick={() => {
              setCurrentPage("doctors-admin");
              window.location.hash = "#/doctors-admin";
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold px-4.5 py-2.5 rounded-lg border border-slate-800"
          >
            Launch Admin Staff Portal
          </button>
        </div>
      </section>

    </div>
  );
}
