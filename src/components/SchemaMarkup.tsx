import { useEffect } from "react";
import { HOSPITAL_INFO } from "../data/hospitalData";

export default function SchemaMarkup() {
  useEffect(() => {
    // Structured Data for Hospital local SEO
    const schema = {
      "@context": "https://schema.org",
      "@type": "Hospital",
      "name": HOSPITAL_INFO.name,
      "image": [
        "https://images.unsplash.com/photo-1587351021355-a479a299d2f9?auto=format&fit=crop&q=80&w=1200",
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000"
      ],
      "telephony": HOSPITAL_INFO.phone,
      "telephone": HOSPITAL_INFO.phone,
      "email": HOSPITAL_INFO.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Near Mangerbuva Chowk, Nere Dattawadi Nere, Dattawadi",
        "addressLocality": "Pimpri-Chinchwad",
        "addressRegion": "Maharashtra",
        "postalCode": "411033",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "18.6186", // approximate for Nere Dattawadi Pimpri-Chinchwad
        "longitude": "73.7123"
      },
      "url": "https://dattawadi-hospital.com", // or relative APP_URL
      "logo": "https://images.unsplash.com/photo-1587351021355-a479a299d2f9?auto=format&fit=crop&q=80&w=200",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "medicalSpecialty": [
        "EmergencyMedicine",
        "GeneralPediatrics",
        "Obstetrics",
        "Gynecology",
        "Endocrinology"
      ]
    };

    const scriptId = "hospital-structured-schema";
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.text = JSON.stringify(schema);

    return () => {
      // clean up on unmount (not strictly needed but good standard)
    };
  }, []);

  return null;
}
