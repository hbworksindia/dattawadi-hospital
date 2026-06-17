import { MessageSquareCode, PhoneCall } from "lucide-react";
import { HOSPITAL_INFO } from "../data/hospitalData";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after a short delay to attract attention naturally
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4500);

    return () => clearTimeout(timer);
  }, []);

  const message = encodeURIComponent(
    `Hello Dattawadi Multispeciality Hospital, I would like to inquire about/book an appointment. Please assist me.`
  );
  const whatsappUrl = `https://wa.me/${HOSPITAL_INFO.whatsapp.replace("+", "")}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Dynamic Pop-up Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="pointer-events-auto bg-white text-slate-800 text-xs font-medium px-4 py-3 rounded-xl shadow-xl border border-emerald-100 flex items-center gap-3 max-w-xs"
          >
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <div>
              <p className="text-slate-900 font-semibold text-xs leading-none">Online Booking Desk</p>
              <p className="text-slate-500 text-[10px] mt-1 leading-normal">Book Appointment on WhatsApp</p>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-600 text-sm ml-1 font-bold"
              aria-label="Close message"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button Stack */}
      <div className="flex gap-3 pointer-events-auto items-center">
        {/* Telephone Call Button as an alternate quick link */}
        <a
          href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
          className="bg-sky-600 hover:bg-sky-700 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105"
          title="Direct Emergency Call"
        >
          <PhoneCall className="w-5 h-5 animate-[pulse_2s_infinite]" />
        </a>

        {/* WhatsApp Icon */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 relative group"
          title="Book Appointment on WhatsApp"
        >
          {/* Notification count */}
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white">
            1
          </span>
          
          <svg
            className="w-7 h-7 fill-current"
            viewBox="0 0 24 24"
            xmlSpace="preserve"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12.012 2C6.5 2 2.012 6.5 2.012 12c0 2.1.6 4 1.8 5.6L2 22l4.6-1.8c1.6 1 3.4 1.8 5.4 1.8 5.5 0 10-4.5 10-10S17.5 2 12.012 2zm6.2 14.1c-.3.4-.9.7-1.4.8-.4 0-1-.1-2.9-.8-2.4-1-3.9-3.4-4-3.6-.1-.2-.9-1.2-.9-2.3 0-1.1.6-1.6.8-1.8.2-.2.5-.3.8-.3h.2c.2 0 .5-.1.8.5.3.6.9 2.2 1 2.4.1.1.1.3 0 .4-.1.2-.2.3-.3.5-.1.1-.3.3-.4.4-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1.9.8 1.7 1.1 2 1.3.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.9.9 2.2 1.1.3.2.5.3.6.4.1.2.1.8-.2 1.2z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
