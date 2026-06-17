import React, { useState, useEffect } from "react";
import { HOSPITAL_INFO, INITIAL_DOCTORS } from "../data/hospitalData";
import { Doctor, Appointment } from "../types";
import { Calendar, PhoneCall, CheckCircle, Smartphone, Clock, Send, ShieldAlert, Sparkles, MessageSquareDot } from "lucide-react";

export default function AppointmentForm() {
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  
  // Patient details state
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [gender, setGender] = useState<"Male" | "Female" | "Others">("Male");
  const [preferredDate, setPreferredDate] = useState("");
  const [department, setDepartment] = useState("General Medicine");
  const [doctorName, setDoctorName] = useState("");
  const [message, setMessage] = useState("");

  const [bookingSuccess, setBookingSuccess] = useState<Appointment | null>(null);

  useEffect(() => {
    // Check if there are customized doctors or a preselected doctor
    const storedDocs = localStorage.getItem("hospital_doctors");
    if (storedDocs) {
      try {
        setDoctors(JSON.parse(storedDocs));
      } catch (e) {
        setDoctors(INITIAL_DOCTORS);
      }
    }

    const preselected = localStorage.getItem("preselected_doctor");
    if (preselected) {
      setDoctorName(preselected);
      // Auto assign department based on selected doctor specs
      const matchingDoc = INITIAL_DOCTORS.find(d => d.name === preselected);
      if (matchingDoc) {
        setDepartment(matchingDoc.specialization);
      }
      localStorage.removeItem("preselected_doctor");
    }
  }, []);

  const handleCreateAppointment = (status: "Pending" | "Confirmed"): Appointment => {
    const newAppointment: Appointment = {
      id: `app-${Date.now()}`,
      fullName,
      mobileNumber,
      age: Number(age) || 30,
      gender,
      preferredDate: preferredDate || new Date().toISOString().split("T")[0],
      department,
      doctorName: doctorName || "Any Available Specialist",
      message: message || "General Consultation Request",
      status,
      createdAt: new Date().toLocaleString()
    };

    // Save locally onto shared registry so Admin panel can query it instantly
    const existing = localStorage.getItem("hospital_appointments");
    let registry: Appointment[] = [];
    if (existing) {
      try {
        registry = JSON.parse(existing);
      } catch (e) {
        registry = [];
      }
    }
    registry.unshift(newAppointment);
    localStorage.setItem("hospital_appointments", JSON.stringify(registry));

    return newAppointment;
  };

  const getWhatsAppMessage = (app: Appointment) => {
    let text = `*DATTAWADI MULTISPECIALITY HOSPITAL* \n`;
    text += `*NEW APPOINTMENT BOOKING DETAILS* \n\n`;
    text += `• *Patient Full Name:* ${app.fullName}\n`;
    text += `• *Age / Gender:* ${app.age} Yrs / ${app.gender}\n`;
    text += `• *Contact Mobile:* ${app.mobileNumber}\n`;
    text += `• *Medical Speciality:* ${app.department}\n`;
    text += `• *Preferred Consult Date:* ${app.preferredDate}\n`;
    text += `• *Requested Consultant:* ${app.doctorName}\n`;
    if (app.message) {
      text += `• *Notes/Symptoms:* ${app.message}\n`;
    }
    text += `\n_Please confirm availability and dispatch suitable consultation slots. Thank you._`;
    return encodeURIComponent(text);
  };

  // Submit via WhatsApp
  const handleWhatsAppInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !mobileNumber) {
      alert("Please enter full name and mobile number to construct booking.");
      return;
    }

    const app = handleCreateAppointment("Confirmed");
    const waUrl = `https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=${getWhatsAppMessage(app)}`;
    
    // Set success indicator
    setBookingSuccess(app);
    
    // Redirect after brief delay
    setTimeout(() => {
      window.open(waUrl, "_blank");
    }, 100);
  };

  // Submit standard Booking on Portal
  const handleSubmitPortalInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !mobileNumber) {
      alert("Please fill out full name and active phone details.");
      return;
    }

    const app = handleCreateAppointment("Pending");
    setBookingSuccess(app);
  };

  const resetFormValues = () => {
    setFullName("");
    setMobileNumber("");
    setAge("");
    setGender("Male");
    setPreferredDate("");
    setDepartment("General Medicine");
    setDoctorName("");
    setMessage("");
    setBookingSuccess(null);
  };

  return (
    <div className="w-full">
      
      {/* Title banner */}
      <section className="bg-slate-900 py-16 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)] flex items-center justify-center"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Clinical Booking Calendar</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">Reserve Your Personal Consultation</h1>
          <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Fill out patient details for immediate slot confirmation options. Your details are validated securely.
          </p>
        </div>
      </section>

      {/* Booking Form Layout block */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form container left (Cols 7) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-150 p-6 sm:p-8 shadow-xs">
            
            {bookingSuccess ? (
              // Success Screen View
              <div className="text-center py-8 space-y-6">
                <div className="h-16 w-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500 border border-emerald-100">
                  <CheckCircle className="w-9 h-9" />
                </div>
                
                <div className="space-y-2">
                  <h2 className="text-xl font-extrabold text-slate-900 uppercase">Appointment Details Formulated!</h2>
                  <p className="text-slate-500 text-xs max-w-md mx-auto leading-relaxed">
                    Patient <span className="font-bold text-slate-800">{bookingSuccess.fullName}</span>'s consultation slot request has been recorded successfully on our database.
                  </p>
                </div>

                {/* Printout confirmation panel */}
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 text-left text-xs space-y-2.5 max-w-md mx-auto">
                  <p className="border-b border-slate-200/65 pb-2 text-[10px] font-bold text-slate-450 uppercase tracking-widest">
                    Receipt details
                  </p>
                  <p className="text-slate-600"><span className="font-bold text-slate-800">Booking ID:</span> {bookingSuccess.id}</p>
                  <p className="text-slate-600"><span className="font-bold text-slate-800">Department:</span> {bookingSuccess.department}</p>
                  <p className="text-slate-600"><span className="font-bold text-slate-800">Consultant:</span> {bookingSuccess.doctorName}</p>
                  <p className="text-slate-600"><span className="font-bold text-slate-800">Target Date:</span> {bookingSuccess.preferredDate}</p>
                  <p className="text-slate-600"><span className="font-bold text-slate-800">Portal Status:</span> <span className="text-amber-700 font-bold uppercase text-[10px]">{bookingSuccess.status}</span></p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                  <a
                    href={`https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=${getWhatsAppMessage(bookingSuccess)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-510 hover:bg-emerald-600 text-white text-xs font-bold px-6 py-3 rounded-lg flex items-center justify-center gap-2 shadow border border-emerald-400"
                  >
                    <MessageSquareDot className="w-4.5 h-4.5" /> Book via WhatsApp Desk
                  </a>
                  
                  <button
                    onClick={resetFormValues}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-6 py-3 rounded-lg text-center"
                  >
                    Schedule New Consult
                  </button>
                </div>
              </div>
            ) : (
              // Active Fill-Form View
              <form className="space-y-6">
                <div className="border-b border-slate-105 pb-3">
                  <h2 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Patient Information Forms</h2>
                  <p className="text-slate-455 text-[10px] mt-0.5">Mandatory slots marked with asterisks (*)</p>
                </div>

                {/* Sub-block Patient name & Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Patient Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sanjay Deshpande"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Active Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 8698854954"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    />
                  </div>
                </div>

                {/* Sub-block Age, Gender, preferred Date */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Age *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 45"
                      value={age}
                      onChange={(e) => setAge(e.target.value ? Number(e.target.value) : "")}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Gender *</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    />
                  </div>
                </div>

                {/* Department & Doctor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Speciality Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    >
                      <option value="General Medicine">General Medicine</option>
                      <option value="Women's Health">Women's Health (OB-GYN)</option>
                      <option value="Pediatric Care">Pediatric Care</option>
                      <option value="Diabetes Specialist">Diabetes Specialist Clinic</option>
                      <option value="General Screening">General Health Checkups</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Preferred Consultant Doctor</label>
                    <select
                      value={doctorName}
                      onChange={(e) => setDoctorName(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white"
                    >
                      <option value="">Any Available Specialist</option>
                      {doctors.map(d => (
                        <option key={d.id} value={d.name}>{d.name} ({d.specialization})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Notes regarding symptoms (optional)</label>
                  <textarea
                    rows={4}
                    placeholder="Briefly detail any physical warnings, pre-existing diabetic indices, fever days, etc."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-white resize-none"
                  ></textarea>
                </div>

                {/* Privacy Warning */}
                <div className="p-3.5 bg-sky-50/50 border border-sky-100 rounded-xl text-[10px] text-slate-500 leading-normal flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>
                    Your medical privacy is highly protected. Submission details are only routed directly to Dattawadi Multispeciality Hospital's private clinical coordinator database.
                  </span>
                </div>

                {/* Two separate trigger actions */}
                <div className="pt-3 flex flex-col sm:flex-row gap-4">
                  {/* WhatsApp Priority Click */}
                  <button
                    type="button"
                    onClick={handleWhatsAppInquiry}
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold py-3.5 px-6 rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  >
                    <Smartphone className="w-4 h-4 text-white" />
                    Book via WhatsApp
                  </button>

                  {/* Standard Portal Click */}
                  <button
                    type="button"
                    onClick={handleSubmitPortalInquiry}
                    className="flex-1 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold py-3.5 px-6 rounded-lg shadow-md transition-colors"
                  >
                    Register Online Securely
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Info cards side (Cols 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Urgent Helpline block */}
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-red-650 animate-ping"></span>
                <span className="text-red-750 font-bold uppercase tracking-widest text-[9px] font-mono">
                  ACTIVE URGENT RESPONSE DESK
                </span>
              </div>
              <h3 className="font-extrabold text-slate-900 text-xs sm:text-sm uppercase tracking-wide">
                Need Immediate Emergency Help?
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed font-sans">
                Physician rosters and diagnostics operate round-the-clock. Call our helpline desk directly to dispatch clinical assistants.
              </p>
              <div className="bg-white border border-red-100 py-3 rounded-xl text-center">
                <a
                  href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                  className="text-red-750 font-black text-xl tracking-wide flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-5 h-5 text-red-650" />
                  {HOSPITAL_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Timings summary */}
            <div className="bg-white border border-slate-150 p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider pb-2 border-b border-slate-50">
                Hospital Consulting Hours
              </h3>
              
              <ul className="space-y-2.5 text-xs text-slate-550 [&>li]:flex [&>li]:justify-between">
                <li>
                  <span className="font-medium text-slate-700">General OP Day Consults</span>
                  <span>9:00 AM - 9:00 PM</span>
                </li>
                <li>
                  <span className="font-medium text-slate-700">Admissions (IPD Wards)</span>
                  <span className="font-bold text-emerald-600">24 Hours Active</span>
                </li>
                <li>
                  <span className="font-medium text-slate-705">Diagnostic Pathology Wing</span>
                  <span className="font-bold text-emerald-600">24 Hours Active</span>
                </li>
                <li>
                  <span className="font-medium text-slate-700">Prescription Pharmacy</span>
                  <span className="font-bold text-emerald-600">24 Hours Active</span>
                </li>
              </ul>
            </div>

            {/* Location guidance */}
            <div className="bg-white border border-slate-150 p-6 rounded-2xl space-y-3.5">
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider pb-2 border-b border-slate-50">
                Directions Assistance
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                Located cleanly near <span className="font-bold text-slate-700">Mangerbuva Chowk</span> at Nere Dattawadi. Accessible with active vehicle entry tracks and free hospital guest parking options.
              </p>
              <a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sky-650 hover:text-sky-800 text-[11px] font-bold"
              >
                Launch Google Maps Driving Track →
              </a>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
