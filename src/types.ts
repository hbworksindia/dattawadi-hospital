export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experience: string; // e.g., "15+ Years"
  timing: string; // e.g., "10:00 AM - 02:00 PM"
  days: string[]; // e.g., ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  imageUrl: string;
  about?: string;
  isAvailableToday?: boolean;
}

export interface HospitalService {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  iconName: string;
  category: "General" | "Specialty" | "Emergency" | "Chronic";
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  fullName: string;
  mobileNumber: string;
  age: number;
  gender: "Male" | "Female" | "Others";
  preferredDate: string;
  department: string;
  doctorName?: string;
  message?: string;
  status: "Pending" | "Confirmed" | "Cancelled";
  createdAt: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  rating: number; // 1-5
  date: string;
  diseaseTreated?: string;
  comment: string;
  initials: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
