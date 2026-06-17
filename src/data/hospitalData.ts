import { Doctor, HospitalService, Facility, Testimonial, FAQ } from "../types";

export const HOSPITAL_INFO = {
  name: "Dattawadi Multispeciality Hospital",
  tagline: "Quality Healthcare With Compassion",
  phone: "+91 8698854954",
  phoneDisplay: "+91 86988 54954",
  whatsapp: "+918698854954",
  whatsappDisplay: "+91 86988 54954",
  email: "contact@dattawadihospital.com",
  emergencyPhone: "+91 8698854954",
  address: "Near Mangerbuva Chowk, Nere Dattawadi Nere, Dattawadi, Pimpri-Chinchwad, Maharashtra 411033, India",
  googleMapsUrl: "https://maps.app.goo.gl/u1otiuBb92uJyRgp7",
  workingHours: "24 Hours (IPD & Emergency) | OPD: 09:00 AM - 09:00 PM (Mon - Sat)",
  landmark: "Near Mangerbuva Chowk, Nere Dattawadi"
};

// Premium, fast loading visual assets with Unsplash fallback matching modern medical themes
export const VISUAL_ASSETS = {
  heroBg: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000",
  aboutImg: "https://images.unsplash.com/photo-1587351021355-a479a299d2f9?auto=format&fit=crop&q=80&w=1200",
  gallery1: "https://images.unsplash.com/photo-1538108149393-fdfd81d9093a?auto=format&fit=crop&q=80&w=1000",
  gallery2: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000",
  gallery3: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000",
  gallery4: "https://images.unsplash.com/photo-1579684389780-defdf60ca4d5?auto=format&fit=crop&q=80&w=1000",
  docMale: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=500",
  docFemale: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=500",
  docMale2: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=500",
  userImages: [
    "https://ibb.co/ym5DQGYx",
    "https://ibb.co/21MrZymB",
    "https://ibb.co/wN6zt4mB",
    "https://ibb.co/gFWZbpmQ"
  ]
};

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Sandip K. Shinde",
    qualification: "MD, General Medicine & Critical Care",
    specialization: "General Medicine",
    experience: "14+ Years",
    timing: "10:00 AM - 01:00 PM | 06:00 PM - 09:00 PM",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    imageUrl: VISUAL_ASSETS.docMale,
    about: "Specialist in managing complex multi-system disorders, infectious diseases, and diabetes mellitus with extreme precision with past associations with premier medical foundations.",
    isAvailableToday: true
  },
  {
    id: "doc-2",
    name: "Dr. Priya S. Patil",
    qualification: "MS, Obstetrics & Gynaecology",
    specialization: "Women's Health",
    experience: "12+ Years",
    timing: "11:00 AM - 02:00 PM | 05:00 PM - 07:00 PM",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    imageUrl: VISUAL_ASSETS.docFemale,
    about: "Expert in pre-natal & post-natal counselings, high-risk pregnancy management, and advanced minimally invasive gynaecological procedures.",
    isAvailableToday: true
  },
  {
    id: "doc-3",
    name: "Dr. Rohan M. Thorat",
    qualification: "DNB, Pediatrics & Neonatology",
    specialization: "Pediatric Care",
    experience: "10+ Years",
    timing: "09:00 AM - 12:00 PM | 04:00 PM - 06:00 PM",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    imageUrl: VISUAL_ASSETS.docMale2,
    about: "Compassionate pediatrician dedicated to newborn care, child development guidance, and essential pediatric preventive clinical schedules.",
    isAvailableToday: true
  },
  {
    id: "doc-4",
    name: "Dr. Amit V. Deshmukh",
    qualification: "MD, Diabetology & Endocrinology",
    specialization: "Diabetes Management",
    experience: "15+ Years",
    timing: "02:00 PM - 05:00 PM",
    days: ["Mon", "Wed", "Fri"],
    imageUrl: "https://images.unsplash.com/photo-1582750433449-64c676f49f40?auto=format&fit=crop&q=80&w=500",
    about: "Focused exclusively on endocrinology, metabolic therapies, diabetic neuropathy checks, and advanced dynamic lifestyle disease interventions.",
    isAvailableToday: false
  }
];

export const HOSPITAL_SERVICES: HospitalService[] = [
  {
    id: "gen-med",
    title: "General Medicine",
    shortDesc: "Comprehensive diagnostics and advanced medical care for acute and chronic internal clinical situations.",
    longDesc: "Our General Medicine department is led by experienced senior physicians who provide primary diagnostic evaluations, customized therapeutic plans, and holistic care. We treat viral fevers, critical organ infections, and coordinate multi-disciplinary therapeutic schedules.",
    benefits: [
      "Access to experienced clinical specialists.",
      "In-house diagnostic laboratory support available.",
      "Comprehensive preventive protocols.",
      "Post-recovery follow-up guidelines."
    ],
    iconName: "Stethoscope",
    category: "General"
  },
  {
    id: "fam-health",
    title: "Family Healthcare",
    shortDesc: "Continuous, compassionate medical care and support for individuals of all age groups.",
    longDesc: "Dedicated to the well-being of your whole family. From regular health screenings and pediatric immunizations to senior citizen preventative checks and routine healthcare maintenance.",
    benefits: [
      "Personalized wellness and dietary blueprints.",
      "Immunization counseling for infants and elderly.",
      "Consolidated multi-generational medical records.",
      "Direct emergency assistance pathways."
    ],
    iconName: "HeartPulse",
    category: "General"
  },
  {
    id: "emergency-care",
    title: "Emergency Care",
    shortDesc: "24/7 round-the-clock emergency support with specialized triage, life support facilities.",
    longDesc: "Equipped with advanced life support equipment, round-the-clock doctors, and fully dedicated emergency beds to handle critical golden-hour medical threats with speed.",
    benefits: [
      "Active 24 hours a day, 365 days a year.",
      "Paramedical triaging and critical care stabilization.",
      "Oxygen supply, cardiac monitors, and emergency drug protocols.",
      "Seamless integration with state-of-the-art ICU resources."
    ],
    iconName: "ShieldAlert",
    category: "Emergency"
  },
  {
    id: "health-checkups",
    title: "Health Checkups",
    shortDesc: "Custom health assessment matrices for early diagnostic tracking and clinical evaluation.",
    longDesc: "Proactive healthcare is key to longevity. We offer custom curated screening packages, including executive wellness evaluations, diabetic profiles, and comprehensive senior assessments.",
    benefits: [
      "Fast, same-day reporting cycles.",
      "Expert consultant physical examination inclusion.",
      "Modern ultrasound and biochemistry analyzer support.",
      "Clear guidance regarding clinical outcomes."
    ],
    iconName: "FileCheck",
    category: "General"
  },
  {
    id: "diabetes-mgmt",
    title: "Diabetes Management",
    shortDesc: "Expert clinical support for type 1, type 2, and gestational diabetes to prevent complexities.",
    longDesc: "Our dedicated endocrinology wing customizes patient therapeutic regimens including continuous glucose telemetry, dietary charts, insulin dose titration, and screening for retinopathy or neuropathy.",
    benefits: [
      "Foot care and vascular health monitoring.",
      "Personalized nutrition and carbohydrate counting.",
      "Continuous glucose evaluation guidance.",
      "Specialized program for gestational wellness."
    ],
    iconName: "Activity",
    category: "Chronic"
  },
  {
    id: "hypertension-care",
    title: "Hypertension Care",
    shortDesc: "Vigilant blood pressure monitoring and dynamic cardiological preventative consulting.",
    longDesc: "Prolonged high blood pressure can impact kidney and heart health. We conduct absolute investigations to diagnose secondary hypertension, optimize medicine combinations, and protect organ reserves.",
    benefits: [
      "24-hour ambulatory blood pressure monitoring coordination.",
      "Target organ protection therapeutic models.",
      "Dietary Approaches to Stop Hypertension (DASH) guidance.",
      "Regular stress-management and lifestyle support."
    ],
    iconName: "Cpu",
    category: "Chronic"
  },
  {
    id: "womens-health",
    title: "Women's Health",
    shortDesc: "Empathetic, fully comprehensive gynaecological and maternal clinical support of global standard.",
    longDesc: "Ensuring holistic medical safety for women across all stages of life, including painless deliveries, reproductive screening, breast wellness, and supportive menopausal transitions.",
    benefits: [
      "High-risk pregnancy specialized medical triage.",
      "Minimally invasive keyhole surgical facilities.",
      "Comprehensive cervical cancer screening.",
      "Empathetic fertility and family counseling."
    ],
    iconName: "Venus",
    category: "Specialty"
  },
  {
    id: "pediatric-care",
    title: "Pediatric Care",
    shortDesc: "Bright, friendly medical care for infants, toddlers, and young adolescents.",
    longDesc: "We provide pediatric consults in a pleasant, low-stress environment. Led by pediatric experts, we run childhood growth tracking, seasonal illness control, and developmental screening.",
    benefits: [
      "Bright, kid-friendly clinical treatment rooms.",
      "WHO-guideline compliant vaccination schedules.",
      "Newborn screening and pediatric emergency support.",
      "Actionable nutritional blueprints for child growth."
    ],
    iconName: "Baby",
    category: "Specialty"
  },
  {
    id: "geriatric-care",
    title: "Geriatric Care",
    shortDesc: "Assiduous, warm and gentle medical service for our senior citizens.",
    longDesc: "Comprehensive care for elderly patients addressing age-related cognitive health, bone density issues, joint pain, multiple medication audits (polypharmacy), and basic physical rehabilitation.",
    benefits: [
      "Prioritized clinical appointments with minimal waits.",
      "Fall prevention coordination and physiotherapy.",
      "Strict regular review and optimization of medication.",
      "Social and emotional counseling support."
    ],
    iconName: "UserCheck",
    category: "Chronic"
  },
  {
    id: "preventive-healthcare",
    title: "Preventive Healthcare",
    shortDesc: "Pioneering lifestyle intervention regimens to stay healthy, strong, and sickness-free.",
    longDesc: "Empowering you to stay ahead of illness. We offer genetic predisposition mapping consultations, clinical nutritional setups, and systematic stress management structures.",
    benefits: [
      "Scientific baseline metabolic screening.",
      "Individual physical capability tests.",
      "Inherent cardiovascular safety charts.",
      "Expert life coaching and resilience training."
    ],
    iconName: "ShieldCheck",
    category: "General"
  }
];

export const HOSPITAL_FACILITIES: Facility[] = [
  {
    id: "fac-1",
    title: "Advanced Consultation Rooms",
    description: "Spacious, comfortable, and private clinical exam spaces supporting quiet patient-physician interactions.",
    iconName: "DoorOpen",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fac-2",
    title: "Serene Waiting Lounge",
    description: "Air-conditioned, modern seating areas with high hygiene parameters and visual health-awareness info feeds.",
    iconName: "Armchair",
    imageUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fac-3",
    title: "Full-Range Pharmacy Support",
    description: "Convenient on-premise pharmacy stocking absolute authentic drugs, surgical accessories, and emergency serums.",
    iconName: "Pill",
    imageUrl: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fac-4",
    title: "Advanced Diagnostic Wing",
    description: "In-house pathology and imaging supporting precise, fast assessment metrics for immediate relief decisions.",
    iconName: "Microscope",
    imageUrl: "https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "fac-5",
    title: "Emergency Assist Unit",
    description: "An isolated fully-equipped trauma workspace setup to stabilize patients instantly upon arrival.",
    iconName: "Ambulance",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    patientName: "Sanjay Deshpande",
    rating: 5,
    date: "2 weeks ago",
    diseaseTreated: "General Medicine & Critical Care",
    comment: "Excellent medical support at Dattawadi. My father was admitted here for critical diagnostic investigation. Thanks to Dr. Sandip, he recovered rapidly. The staff was extremely polite and the rooms are neat.",
    initials: "SD"
  },
  {
    id: "t-2",
    patientName: "Meenakshi Kulkarni",
    rating: 5,
    date: "1 month ago",
    diseaseTreated: "Maternity & Pediatric Support",
    comment: "The finest healthcare experience in Pimpri Chinchwad. Had a very smooth delivery experience. Dr. Priya provided regular counseling and treated us like closely-knit relatives. Highly recommended!",
    initials: "MK"
  },
  {
    id: "t-3",
    patientName: "Ramesh Sonawane",
    rating: 5,
    date: "3 weeks ago",
    diseaseTreated: "Diabetes & Hypertension Management",
    comment: "Extremely professional doctors. I got my diabetic neuropathy testing done here. The approach here is scientifically advanced yet pocket-friendly. A true multispeciality marvel for Dattawadi.",
    initials: "RS"
  },
  {
    id: "t-4",
    patientName: "Archana Jadhav",
    rating: 5,
    date: "2 months ago",
    diseaseTreated: "Pediatric Care",
    comment: "Dr. Rohan Thorat is exceptionally caring with toddlers. My daughter was afraid of hospital visits, but the joyful atmosphere and kind approach put her totally at ease. Standard of care is unmatched.",
    initials: "AJ"
  }
];

export const FREQUENT_QUESTIONS: FAQ[] = [
  {
    question: "What are the outpatient (OPD) clinic hours at Dattawadi Multispeciality Hospital?",
    answer: "Our standard outpatient (OPD) consultations operate from 09:00 AM to 09:00 PM, Monday through Saturday. However, emergency clinical trauma assistance and inpatient hospitalizations are operational 24 hours a day, 365 days a year."
  },
  {
    question: "How can I book an immediate doctor consultation appointment?",
    answer: "You can schedule appointments either through our online Appointment Booking Page, by directly calling +91 8698854954, or by using our continuous click-to-WhatsApp float icon which instantly starts a WhatsApp chat with our medical booking desk."
  },
  {
    question: "Does the hospital require advance registration fees?",
    answer: "No, we believe in patient-first healthcare. Registration processing takes place smoothly at our main reception lounge on arrival. No advanced booking deposits are requested."
  },
  {
    question: "Do you offer in-hospital medicine supply and primary check tests?",
    answer: "Yes, Dattawadi Multispeciality Hospital has a fully equipped 24/7 internal medical store and a rapid diagnostic laboratory path wing, which guarantees prompt acquisition of testing reports and necessary medicines."
  },
  {
    question: "What safety and sanitization standards are followed at the hospital?",
    answer: "Our hospital follows deep hourly sterilization routines, HEPA air filtrations, certified medical waste dispose protocols, and strict clinical hand hygiene to match the best national healthcare metrics."
  }
];
