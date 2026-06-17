import React, { useState } from "react";
import { HOSPITAL_INFO } from "../data/hospitalData";
import { Phone, MapPin, Clock, Mail, CheckCircle2, Smartphone, PhoneCall } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please fill out full name and active phone parameters.");
      return;
    }
    setIsSubmitted(true);
  };

  const mapIframeUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.252069255866!2d73.7101563!3d18.6527188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2f50ebd4c45b9%3A0xe541705b637be5cd!2sDattawadi%20Multispeciality%20Hospital!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

  return (
    <div className="w-full">
      
      {/* Banner */}
      <section className="bg-slate-900 py-16 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Reach Us Instantly</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight">Contact Our Medical Desk</h1>
          <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Get driving directions, check specialist outpatient availability times, or submit standard electronic queries.
          </p>
        </div>
      </section>

      {/* Main layout */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Card Left: Contact details summaries (Cols 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="text-sky-600 font-bold uppercase text-[10px] tracking-widest block font-mono">Location & Details</span>
              <h2 className="text-2xl font-sans font-extrabold text-slate-900 tracking-tight">Direct Connecting Desks</h2>
            </div>

            <div className="bg-white rounded-2xl border border-slate-150 p-6 space-y-6 shadow-xs">
              
              <ul className="space-y-6 font-sans">
                {/* Physical Address description */}
                <li className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wide">Physical Address</h4>
                    <p className="text-slate-550 text-[11px] sm:text-xs mt-1 leading-relaxed">
                      Near Mangerbuva Chowk,<br />
                      Nere Dattawadi Nere, Dattawadi,<br />
                      Pimpri-Chinchwad, Maharashtra 411033
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold"> Landmark: Near Mangerbuva Chowk</p>
                  </div>
                </li>

                {/* Patient Inquiries dial */}
                <li className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wide">Helpline Desk</h4>
                    <p className="text-slate-550 text-[11px] mt-1 space-y-1">
                      <a href={`tel:${HOSPITAL_INFO.phone}`} className="hover:text-sky-600 font-semibold block text-slate-800">
                        {HOSPITAL_INFO.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </li>

                {/* Email Support */}
                <li className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wide">Email Directory</h4>
                    <p className="text-slate-550 text-[11px] mt-1">
                      <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-sky-600 font-semibold text-slate-800">
                        {HOSPITAL_INFO.email}
                      </a>
                    </p>
                  </div>
                </li>

                {/* Working hours details */}
                <li className="flex items-start gap-4">
                  <div className="h-9 w-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wide">Working Consultation Hours</h4>
                    <p className="text-slate-550 text-[11px] mt-1 leading-relaxed">
                      IPD Admissions / Trauma Units: <span className="font-bold text-emerald-600">24 Hours Active</span> <br />
                      OPD Clinic Visits: 09:00 AM - 09:00 PM (Mon - Sat)
                    </p>
                  </div>
                </li>
              </ul>

              {/* Direct Touch dials */}
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <a
                  href={`tel:${HOSPITAL_INFO.phone}`}
                  className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold py-2.5 px-4 rounded-lg flex-1 text-center"
                >
                  Place Call Now
                </a>
                
                <a
                  href={`https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=Hello%2C%20I%20wish%20to%20place%20an%20inquiry%20regarding%20Dattawadi%20Multispeciality%20Hospital.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-510 hover:bg-emerald-600 text-white text-xs font-semibold py-2.5 px-4 rounded-lg flex-1 text-center flex items-center justify-center gap-1 border border-emerald-400"
                >
                  WhatsApp Help
                </a>
              </div>

            </div>
          </div>

          {/* Card Right: Interactive Contact Form (Cols 7) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-150 p-6 sm:p-8 shadow-xs">
            
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="h-14 w-14 bg-emerald-50 text-emerald-500 rounded-full border border-emerald-100 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm uppercase">Message Transmitted successfully!</h3>
                <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                  Thank you for your inquiry. Our clinical coordinator desk will examine your parameters and contact you on phone or WhatsApp shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-sky-655 hover:text-sky-800 text-xs font-bold pt-2 mt-4"
                >
                  Submit Alternative Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-50 pb-2">
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Leave an Electronic Inquiry</h3>
                  <p className="text-slate-450 text-[10px]">Your information remains confidential and secure.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Meenakshi Kulkarni"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. patient@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Your Inquiry Message *</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Briefly detail what health diagnostics, package parameters or timings check you are interested in exploring..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full text-xs p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold py-3 rounded-lg shadow uppercase transition-colors"
                >
                  Secure Submit Inquiry
                </button>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* Embedded Live Google Map section full screen */}
      <section className="w-full bg-white h-[400px] border-t border-slate-150">
        <iframe
          src={mapIframeUrl}
          className="w-full h-full border-0 outline-none"
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Hospital Map View"
        ></iframe>
      </section>

    </div>
  );
}
