import { useState } from "react";
import { ShieldAlert, BookOpen, AlertCircle, FileSpreadsheet } from "lucide-react";

export default function Legal() {
  const [currentTab, setCurrentTab] = useState<"privacy" | "terms">("privacy");


  return (
    <div className="w-full">
      
      {/* Page Title Block */}
      <section className="bg-slate-900 py-12 text-center text-white relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-2.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Clinical Compliances</span>
          <h1 className="text-2xl md:text-3xl font-sans font-extrabold tracking-tight">Regulatory Trust & Documentation</h1>
          <p className="text-slate-350 text-[11px] max-w-lg mx-auto">
            Review hospital clinical privacy models, healthcare parameters, and general website service terms as registered under legislative guidelines.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="py-16 bg-slate-50 min-h-[500px]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          {/* Quick tab selectors */}
          <div className="flex bg-white rounded-xl border border-slate-200 p-1 mb-10 max-w-md mx-auto">
            <button
              onClick={() => setCurrentTab("privacy")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                currentTab === "privacy"
                  ? "bg-slate-900 text-white shadow"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> Privacy Policy
            </button>
            <button
              onClick={() => setCurrentTab("terms")}
              className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                currentTab === "terms"
                  ? "bg-slate-900 text-white shadow"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" /> Terms & Conditions
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-150 p-6 md:p-10 shadow-xs prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed font-sans space-y-6">
            
            {/* Tab 1: Privacy Policy */}
            {currentTab === "privacy" ? (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-lg font-extrabold text-slate-900 uppercase">HIPAA & Clinical Patient Privacy Policy</h2>
                  <p className="text-[11px] text-slate-400 mt-1">Last revised: June 17, 2026 • Registered Private Medical Council</p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">1. Scope of Patient Data Collection</h3>
                  <p>
                    Dattawadi Multispeciality Hospital maintains rigid parameters regarding digital patient collection. Information filed upon requesting online consultation—including Patient Full Name, age, gender classifications, pre-existing symptoms lists, and mobile telephone numbers—are processed strictly to confirm doctor time reservations.
                  </p>
                  
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">2. Clinical Record Safeguards</h3>
                  <p>
                    Any physical or programmatic details logged under our clinical consultation matrices are shielded under the highest security measures. We do NOT lease, exchange, or dispatch patient medical parameters to third-party commercial databases. Information is routed securely under encrypted tunnels directly to our on-premise local server.
                  </p>

                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">3. Portals and WhatsApp Bridges</h3>
                  <p>
                    When selecting our prioritized "Book via WhatsApp" CTA button, you understand details are transmitted directly onto WhatsApp's private messaging interface which is protected under their distinct end-to-end encryption certifications.
                  </p>

                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">4. Contact Rights & Revisions</h3>
                  <p>
                    Patients maintain absolute rights to request a complete wipe of their booked consultation history from our administrative databases. Contact <a href="mailto:contact@dattawadihospital.com" className="text-sky-655 underline font-bold">contact@dattawadihospital.com</a> or phone our central administrative desk at <span className="font-bold text-slate-800">+91 8698854954</span> to initialize data deletion protocols.
                  </p>
                </div>
              </div>
            ) : (
              // Tab 2: Terms and Conditions
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-lg font-extrabold text-slate-900 uppercase">Hospital Website General Terms & Conditions</h2>
                  <p className="text-[11px] text-slate-400 mt-1">Effective Date: June 17, 2026</p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">1. Information Accuracy Disclaimer</h3>
                  <p>
                    All health publications, service summaries, and FAQs listed on this platform are composed for general consumer awareness. These elements do NOT constitute professional emergency instructions or replacement of physical, personalized clinical diagnoses.
                  </p>

                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">2. Scheduling Priorities</h3>
                  <p>
                    Registering an outpatient request through our appointment calendar does NOT guarantee instant physician consultation slots. All allocations are subject to real-time physical availability in OPD rotations, clinical emergencies, and immediate triage priorities.
                  </p>

                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">3. Zero Registration Deposits</h3>
                  <p>
                    We operate with extreme transparency. Dattawadi Multispeciality Hospital does NOT request digital credit card deposits, wire transfers, or advance registration payments through this portal. General payments for consultation fees are managed transparently at our physical reception lounge.
                  </p>

                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wide">4. Jurisdiction & Clinical Disputes</h3>
                  <p>
                    Any procedural dispute or operational liability occurring within the clinical vicinity is evaluated strictly under the local municipal jurisdiction guidelines of Pimpri-Chinchwad, Maharashtra.
                  </p>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
