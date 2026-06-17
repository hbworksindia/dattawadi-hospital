import React, { useState, useEffect } from "react";
import { INITIAL_DOCTORS } from "../data/hospitalData";
import { Doctor, Appointment } from "../types";
import { Plus, Trash2, Calendar, FileText, Check, X, ShieldCheck, RefreshCw, UserPlus2, User } from "lucide-react";

export default function DoctorsAdmin() {
  const [activeTab, setActiveTab] = useState<"doctors" | "appointments">("doctors");
  const [doctorsList, setDoctorsList] = useState<Doctor[]>([]);
  const [appointmentsList, setAppointmentsList] = useState<Appointment[]>([]);

  // Add doctor form fields
  const [name, setName] = useState("");
  const [qualification, setQualification] = useState("");
  const [specialization, setSpecialization] = useState("General Medicine");
  const [experience, setExperience] = useState("");
  const [timing, setTiming] = useState("");
  const [about, setAbout] = useState("");
  const [days, setDays] = useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
  const [isAvailableToday, setIsAvailableToday] = useState(true);
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=500");

  const [notification, setNotification] = useState<{ message: string; type: "success" | "info" } | null>(null);

  // Load state from local storage securely
  useEffect(() => {
    const storedDocs = localStorage.getItem("hospital_doctors");
    if (storedDocs) {
      try {
        setDoctorsList(JSON.parse(storedDocs));
      } catch (e) {
        setDoctorsList(INITIAL_DOCTORS);
      }
    } else {
      setDoctorsList(INITIAL_DOCTORS);
      localStorage.setItem("hospital_doctors", JSON.stringify(INITIAL_DOCTORS));
    }

    const storedAppointments = localStorage.getItem("hospital_appointments");
    if (storedAppointments) {
      try {
        setAppointmentsList(JSON.parse(storedAppointments));
      } catch (e) {
        setAppointmentsList([]);
      }
    } else {
      // Seed a couple mock historical appointments to demonstrate the dashboard's capabilities on load
      const seeds: Appointment[] = [
        {
          id: "seed-1",
          fullName: "Rajesh Gaikwad",
          mobileNumber: "+91 9823456789",
          age: 44,
          gender: "Male",
          preferredDate: "2026-06-20",
          department: "General Medicine",
          doctorName: "Dr. Sandip K. Shinde",
          message: "Regular diabetes follow-up consultation requested.",
          status: "Confirmed",
          createdAt: new Date(Date.now() - 86400000).toLocaleString()
        },
        {
          id: "seed-2",
          fullName: "Sunita Deshmukh",
          mobileNumber: "+91 8652391024",
          age: 29,
          gender: "Female",
          preferredDate: "2026-06-21",
          department: "Women's Health",
          doctorName: "Dr. Priya S. Patil",
          message: "Pre-natal general routing pregnancy guidance.",
          status: "Pending",
          createdAt: new Date().toLocaleString()
        }
      ];
      setAppointmentsList(seeds);
      localStorage.setItem("hospital_appointments", JSON.stringify(seeds));
    }
  }, []);

  const triggerNotification = (msg: string, type: "success" | "info" = "success") => {
    setNotification({ message: msg, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Add Doctors Function
  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !qualification || !experience || !timing) {
      triggerNotification("Please fill out all mandatory doctor fields.", "info");
      return;
    }

    const newDoc: Doctor = {
      id: `doc-${Date.now()}`,
      name,
      qualification,
      specialization,
      experience: experience.includes("Years") ? experience : `${experience}+ Years`,
      timing,
      days,
      imageUrl,
      about: about || `Qualified clinical practitioner focusing on advanced preventive care & specialized medical guidelines.`,
      isAvailableToday
    };

    const updated = [...doctorsList, newDoc];
    setDoctorsList(updated);
    localStorage.setItem("hospital_doctors", JSON.stringify(updated));

    // Reset Form
    setName("");
    setQualification("");
    setExperience("");
    setTiming("");
    setAbout("");
    setIsAvailableToday(true);

    triggerNotification(`Dr. ${name} registered successfully onto Database!`);
  };

  // Delete Doctor Function
  const handleDeleteDoctor = (id: string, docName: string) => {
    if (window.confirm(`Are you absolutely sure you want to remove Dr. ${docName} from hospital panel?`)) {
      const updated = doctorsList.filter((d) => d.id !== id);
      setDoctorsList(updated);
      localStorage.setItem("hospital_doctors", JSON.stringify(updated));
      triggerNotification(`Dr. ${docName} deleted successfully.`, "info");
    }
  };

  // Update Appointment status function
  const handleUpdateAppointment = (id: string, newStatus: "Confirmed" | "Cancelled") => {
    const updated = appointmentsList.map((app) => {
      if (app.id === id) {
        return { ...app, status: newStatus };
      }
      return app;
    });
    setAppointmentsList(updated);
    localStorage.setItem("hospital_appointments", JSON.stringify(updated));
    triggerNotification(`Appointment status modified to ${newStatus}.`);
  };

  // Erase standard dummy appointments
  const handleClearAppointments = () => {
    if (window.confirm("Perform hard database wipe on current local appointment registry?")) {
      setAppointmentsList([]);
      localStorage.removeItem("hospital_appointments");
      triggerNotification("Appointment registry wiped successfully.", "info");
    }
  };

  // Reset list of doctors to code factory specifications
  const handleResetDoctors = () => {
    if (window.confirm("Revert doctors roster to default initial setup? Custom changes will be lost.")) {
      setDoctorsList(INITIAL_DOCTORS);
      localStorage.setItem("hospital_doctors", JSON.stringify(INITIAL_DOCTORS));
      triggerNotification("Doctors roster restored to default setup.");
    }
  };

  return (
    <div className="w-full">
      
      {/* Banner */}
      <section className="bg-slate-900 py-12 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)] flex items-center justify-center"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-500/10 border border-sky-500/30 text-xs text-sky-400 font-mono font-bold uppercase tracking-wider rounded-full mx-auto justify-center">
            🔐 Administration Panel Secure Mode
          </div>
          <h1 className="text-2xl md:text-3xl font-sans font-extrabold tracking-tight">Staff Management Portal</h1>
          <p className="text-slate-350 text-[11px] font-sans max-w-xl mx-auto">
            Simulate administrative privileges to maintain clinical rotations, doctors duty lists, and verify patient consultations logs in real-time.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Dynamic Status Notifications */}
        {notification && (
          <div className={`p-4 rounded-xl border mb-8 flex items-center gap-2.5 transition-all text-xs font-semibold ${
            notification.type === "success" 
              ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
              : "bg-sky-50 border-sky-100 text-sky-800"
          }`}>
            <ShieldCheck className="w-4.5 h-4.5 shrink-0" />
            <span>{notification.message}</span>
          </div>
        )}

        {/* Tab Selection */}
        <div className="flex border-b border-slate-200 gap-4 mb-8">
          <button
            onClick={() => setActiveTab("doctors")}
            className={`pb-3.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === "doctors"
                ? "text-sky-600 border-sky-600"
                : "text-slate-450 border-transparent hover:text-slate-800"
            }`}
          >
            Practitioners roster ({doctorsList.length})
          </button>
          
          <button
            onClick={() => setActiveTab("appointments")}
            className={`pb-3.5 text-xs font-bold uppercase tracking-wider border-b-2 transition-all ${
              activeTab === "appointments"
                ? "text-sky-600 border-sky-600"
                : "text-slate-450 border-transparent hover:text-slate-800"
            }`}
          >
            Live Appointments Log ({appointmentsList.length})
          </button>
        </div>

        {/* Tab 1: Manage Doctors */}
        {activeTab === "doctors" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Add Doctor Form Col */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-150 p-6 space-y-6">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <UserPlus2 className="w-5 h-5 text-sky-600" />
                <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Register New Physician</h3>
              </div>

              <form onSubmit={handleAddDoctor} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Dr. Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Sandip K. Shinde"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Qualification *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. MD, MBBS"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Specialization *</label>
                    <select
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      className="w-full text-xs p-2.5 border border-slate-200 bg-white rounded-lg outline-none focus:border-sky-500"
                    >
                      <option value="General Medicine">General Medicine</option>
                      <option value="Women's Health">Women's Health (OB-GYN)</option>
                      <option value="Pediatric Care">Pediatric Care</option>
                      <option value="Diabetes Specialist">Diabetes Management</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Experience (Years) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 12+ Years"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Timing Slot *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10:00 AM - 01:00 PM | 06:00 PM - 09:00 PM"
                    value={timing}
                    onChange={(e) => setTiming(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Short Description (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Brief doctor history, specialized treatment highlights..."
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-200 rounded-lg outline-none focus:border-sky-500 resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="isAvail"
                    checked={isAvailableToday}
                    onChange={(e) => setIsAvailableToday(e.target.checked)}
                    className="rounded border-slate-200 h-4 w-4 text-sky-600"
                  />
                  <label htmlFor="isAvail" className="text-xs text-slate-700 select-none">
                    Currently Active & On-Duty Today
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold py-3 rounded-lg shadow transition-colors"
                >
                  Confirm Registration
                </button>
              </form>
            </div>

            {/* Existing Doctors List Col */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-sans font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Active Clinical Roster Panel
                </h3>
                <button
                  onClick={handleResetDoctors}
                  className="text-sky-600 hover:text-sky-850 text-xs font-semibold flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reset Default Doctors
                </button>
              </div>

              <div className="space-y-4">
                {doctorsList.map((doc) => (
                  <div
                    key={doc.id}
                    className="bg-white border border-slate-150 p-4 rounded-xl flex items-center gap-4 justify-between"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-12 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                        <img src={doc.imageUrl} alt={doc.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs uppercase">{doc.name}</h4>
                        <p className="text-[10px] text-sky-600 font-semibold">{doc.qualification}</p>
                        <p className="text-[10px] text-slate-400">{doc.specialization} • {doc.experience} Exp</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                        doc.isAvailableToday 
                          ? "bg-emerald-50 text-emerald-700" 
                          : "bg-slate-100 text-slate-400"
                      }`}>
                        {doc.isAvailableToday ? "On Duty" : "Off Duty"}
                      </span>
                      
                      <button
                        onClick={() => handleDeleteDoctor(doc.id, doc.name)}
                        className="p-1.5 text-slate-350 hover:text-red-500 rounded hover:bg-slate-50 transition-colors"
                        title="Delete Doctor profile"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Manage Appointments */}
        {activeTab === "appointments" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Patient Intake Registry Log
                </h3>
                <p className="text-[11px] text-slate-400">
                  Manage patient consulting schedules booked dynamically using client booking portal.
                </p>
              </div>
              <button
                onClick={handleClearAppointments}
                disabled={appointmentsList.length === 0}
                className="text-red-650 hover:text-red-800 disabled:text-slate-300 text-xs font-semibold flex items-center gap-1 transition-all"
              >
                Clear Log History
              </button>
            </div>

            {appointmentsList.length === 0 ? (
              <div className="text-center py-24 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <FileText className="w-10 h-10 text-slate-305 mx-auto mb-3" />
                <p className="text-slate-800 font-bold text-xs uppercase">No Patient bookings recorded yet</p>
                <p className="text-slate-500 text-[10px] mt-1">Book items inside appointment form to list them here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {appointmentsList.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-2xl border border-slate-150 p-5 space-y-4 shadow-xs"
                  >
                    {/* Patient detail line */}
                    <div className="flex justify-between items-start gap-3 border-b border-slate-50 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wide">
                            {app.fullName}
                          </h4>
                          <span className="text-[10px] text-slate-450">
                            (Age {app.age} • {app.gender})
                          </span>
                        </div>
                        <p className="text-slate-500 text-[11px] mt-1">
                          Phone: <span className="text-slate-800 font-medium">{app.mobileNumber}</span>
                        </p>
                      </div>

                      <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded uppercase ${
                        app.status === "Confirmed"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-150"
                          : app.status === "Cancelled"
                          ? "bg-red-50 text-red-650"
                          : "bg-amber-50 text-amber-700 border border-amber-100"
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    {/* Consulting Request detail block */}
                    <div className="bg-slate-50/70 rounded-xl p-3 text-[11px] grid grid-cols-2 gap-y-2 gap-x-4">
                      <div>
                        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-wider">Department</p>
                        <p className="font-semibold text-slate-800 mt-0.5">{app.department}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-wider">Requested Dr.</p>
                        <p className="font-semibold text-slate-800 mt-0.5">{app.doctorName || "Any Available"}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-wider">Date Request</p>
                        <p className="font-semibold text-slate-800 mt-0.5">{app.preferredDate}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-wider">Logged Timestamp</p>
                        <p className="text-slate-500 mt-0.5">{app.createdAt.split(",")[0]}</p>
                      </div>
                    </div>

                    {app.message && (
                      <div className="border-l-2 border-slate-200 pl-2.5 text-[10px] text-slate-500">
                        <span className="font-bold">Message:</span> "{app.message}"
                      </div>
                    )}

                    {/* Interactive update actions */}
                    {app.status === "Pending" && (
                      <div className="flex items-center gap-2 pt-2">
                        <button
                          onClick={() => handleUpdateAppointment(app.id, "Confirmed")}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] uppercase py-1.5 px-3 rounded flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> Confirm Slot
                        </button>
                        <button
                          onClick={() => handleUpdateAppointment(app.id, "Cancelled")}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold text-[10px] uppercase py-1.5 px-3 rounded flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> Cancel Slot
                        </button>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
