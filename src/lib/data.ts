// ============================================================
// Vivek Hospital — Site content data
// ============================================================

export const HOSPITAL = {
  name: "Vivek Hospital",
  tagline: "Your Health, Our Happiness",
  shortIntro:
    "A 150-bed multispecialty hospital delivering advanced, affordable and compassionate healthcare to every family we serve.",
  emergencyPhone: "+91 98100 24247",
  receptionPhone: "+91 11 4567 7700",
  whatsappPhone: "+91 98100 24248",
  email: "care@vivekhospital.com",
  address: "Plot 21, Green Park Extension, New Delhi 110016, India",
  opdHours: "Monday – Saturday: 9:00 AM – 8:00 PM  |  Sunday: 10:00 AM – 2:00 PM",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Green+Park+Extension+New+Delhi",
};

// ---------------- Departments ----------------

export type Department = {
  id: string;
  name: string;
  icon: string; // lucide icon key mapped in components
  blurb: string;
  highlights: string[];
};

export const DEPARTMENTS: Department[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "heart-pulse",
    blurb: "Complete heart care from preventive screening to complex interventional procedures.",
    highlights: ["24×7 Cath Lab", "Angioplasty & Stenting", "Echocardiography"],
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Joint Replacement",
    icon: "bone",
    blurb: "Advanced bone, joint and spine care with minimally invasive techniques.",
    highlights: ["Knee & Hip Replacement", "Sports Injury Care", "Arthroscopy"],
  },
  {
    id: "neurology",
    name: "Neurology & Neurosurgery",
    icon: "brain",
    blurb: "Comprehensive treatment for stroke, epilepsy, Parkinson's and complex brain conditions.",
    highlights: ["Stroke Unit", "Neuro ICU", "Brain Tumor Surgery"],
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Neonatology",
    icon: "baby",
    blurb: "Gentle, expert care for newborns, children and adolescents — from NICU to vaccination.",
    highlights: ["Level III NICU", "Child Vaccination", "Pediatric ICU"],
  },
  {
    id: "gynaecology",
    name: "Obstetrics & Gynaecology",
    icon: "heart-handshake",
    blurb: "Safe motherhood, painless delivery and complete women's wellness at every life stage.",
    highlights: ["Painless Delivery", "Laparoscopic Surgery", "Fertility Care"],
  },
  {
    id: "general-surgery",
    name: "General & Laparoscopic Surgery",
    icon: "stethoscope",
    blurb: "Minimally access surgery for hernia, gallbladder, appendix and more with faster recovery.",
    highlights: ["Laparoscopic Gallbladder", "Hernia Repair", "Day-care Surgery"],
  },
  {
    id: "ent",
    name: "ENT (Otolaryngology)",
    icon: "ear",
    blurb: "Ear, nose and throat care including endoscopic sinus surgery and hearing restoration.",
    highlights: ["Sinus Surgery", "Tonsillectomy", "Hearing Aids"],
  },
  {
    id: "dermatology",
    name: "Dermatology & Cosmetology",
    icon: "sparkles",
    blurb: "Medical and aesthetic skin, hair and nail treatments backed by modern laser technology.",
    highlights: ["Laser Therapy", "Hair Restoration", "Acne & Scar Care"],
  },
  {
    id: "gastroenterology",
    name: "Gastroenterology",
    icon: "activity",
    blurb: "Digestive health expertise with advanced endoscopy and liver care services.",
    highlights: ["Endoscopy & Colonoscopy", "Liver Clinic", "Capsule Endoscopy"],
  },
  {
    id: "pulmonology",
    name: "Pulmonology & Chest Care",
    icon: "wind",
    blurb: "Asthma, COPD, sleep apnea and chest disease management with pulmonary function labs.",
    highlights: ["Bronchoscopy", "Sleep Studies", "Asthma Clinic"],
  },
  {
    id: "urology",
    name: "Urology & Nephrology",
    icon: "droplets",
    blurb: "Kidney stone, prostate and dialysis services with advanced laser urology procedures.",
    highlights: ["Laser Stone Removal", "Dialysis Unit", "Prostate Care"],
  },
  {
    id: "diabetology",
    name: "Diabetology & Endocrinology",
    icon: "clipboard-check",
    blurb: "Structured diabetes reversal, thyroid and hormone disorder management programs.",
    highlights: ["Diabetes Clinic", "Thyroid Care", "Weight Management"],
  },
];

// ---------------- Doctors ----------------

export type Doctor = {
  id: string;
  name: string;
  departmentId: string;
  specialty: string;
  qualifications: string;
  experience: number;
  timing: string;
  image: string;
  days: string;
};

export const DOCTORS: Doctor[] = [
  {
    id: "dr-vivek-sharma",
    name: "Dr. Vivek Sharma",
    departmentId: "cardiology",
    specialty: "Senior Interventional Cardiologist",
    qualifications: "MBBS, MD, DM (Cardiology), FSCAI",
    experience: 22,
    timing: "10:00 AM – 2:00 PM",
    image: "/images/dr-vivek.png",
    days: "Mon, Wed, Fri",
  },
  {
    id: "dr-priya-menon",
    name: "Dr. Priya Menon",
    departmentId: "gynaecology",
    specialty: "Senior Obstetrician & Gynaecologist",
    qualifications: "MBBS, MS (OBG), FMAS",
    experience: 18,
    timing: "11:00 AM – 4:00 PM",
    image: "/images/dr-priya.png",
    days: "Mon – Sat",
  },
  {
    id: "dr-arjun-nair",
    name: "Dr. Arjun Nair",
    departmentId: "orthopedics",
    specialty: "Joint Replacement & Sports Surgeon",
    qualifications: "MBBS, MS (Ortho), FRCS",
    experience: 20,
    timing: "9:00 AM – 1:00 PM",
    image: "/images/dr-arjun.png",
    days: "Tue, Thu, Sat",
  },
  {
    id: "dr-kavita-deshmukh",
    name: "Dr. Kavita Deshmukh",
    departmentId: "pediatrics",
    specialty: "Pediatrician & Neonatologist",
    qualifications: "MBBS, MD (Pediatrics), Fellowship in Neonatology",
    experience: 12,
    timing: "10:00 AM – 3:00 PM",
    image: "/images/dr-kavita.png",
    days: "Mon – Sat",
  },
  {
    id: "dr-rohan-kapoor",
    name: "Dr. Rohan Kapoor",
    departmentId: "neurology",
    specialty: "Neurologist & Stroke Specialist",
    qualifications: "MBBS, MD, DM (Neurology)",
    experience: 16,
    timing: "11:00 AM – 5:00 PM",
    image: "/images/dr-rohan.png",
    days: "Mon, Wed, Sat",
  },
  {
    id: "dr-ananya-iyer",
    name: "Dr. Ananya Iyer",
    departmentId: "dermatology",
    specialty: "Consultant Dermatologist",
    qualifications: "MBBS, MD (Dermatology)",
    experience: 10,
    timing: "12:00 PM – 6:00 PM",
    image: "/images/dr-ananya.png",
    days: "Tue, Thu – Sat",
  },
  {
    id: "dr-suresh-reddy",
    name: "Dr. Suresh Reddy",
    departmentId: "gastroenterology",
    specialty: "Senior Gastroenterologist",
    qualifications: "MBBS, MD, DM (Gastroenterology)",
    experience: 21,
    timing: "10:00 AM – 2:00 PM",
    image: "/images/dr-suresh.png",
    days: "Tue, Thu, Sat",
  },
  {
    id: "dr-meera-joshi",
    name: "Dr. Meera Joshi",
    departmentId: "ent",
    specialty: "ENT Surgeon",
    qualifications: "MBBS, MS (ENT), FAEH",
    experience: 14,
    timing: "9:00 AM – 1:00 PM",
    image: "/images/dr-meera.png",
    days: "Mon, Wed, Fri",
  },
  {
    id: "dr-vikram-chauhan",
    name: "Dr. Vikram Chauhan",
    departmentId: "general-surgery",
    specialty: "Laparoscopic & General Surgeon",
    qualifications: "MBBS, MS (Surgery), FMAS, FIAGES",
    experience: 19,
    timing: "10:00 AM – 4:00 PM",
    image: "/images/dr-vikram.png",
    days: "Mon – Fri",
  },
  {
    id: "dr-neha-gupta",
    name: "Dr. Neha Gupta",
    departmentId: "diabetology",
    specialty: "Endocrinologist & Diabetologist",
    qualifications: "MBBS, MD, DM (Endocrinology)",
    experience: 11,
    timing: "11:00 AM – 5:00 PM",
    image: "/images/dr-neha.png",
    days: "Mon, Thu, Sat",
  },
  {
    id: "dr-aditya-bose",
    name: "Dr. Aditya Bose",
    departmentId: "pulmonology",
    specialty: "Pulmonologist & Sleep Specialist",
    qualifications: "MBBS, MD (Pulmonary Medicine)",
    experience: 13,
    timing: "10:00 AM – 3:00 PM",
    image: "/images/dr-aditya.png",
    days: "Tue, Wed, Fri",
  },
  {
    id: "dr-shalini-rao",
    name: "Dr. Shalini Rao",
    departmentId: "urology",
    specialty: "Urologist & Kidney Transplant Surgeon",
    qualifications: "MBBS, MS, MCh (Urology)",
    experience: 17,
    timing: "12:00 PM – 6:00 PM",
    image: "/images/dr-shalini.png",
    days: "Mon, Wed, Sat",
  },
];

// ---------------- Testimonials ----------------

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  treatment: string;
  rating: number;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ramesh Agarwal",
    location: "New Delhi",
    treatment: "Cardiac Bypass Surgery",
    rating: 5,
    quote:
      "My father's bypass surgery at Vivek Hospital was handled with remarkable skill. The cardiac team explained every step to our family, and the ICU care was world-class. He walked out of the hospital within six days — truly grateful.",
  },
  {
    id: "t2",
    name: "Sunita Sharma",
    location: "Gurugram",
    treatment: "Painless Delivery",
    rating: 5,
    quote:
      "Dr. Priya Menon and her team made my first delivery a beautiful experience. The labour rooms were spotless, the nurses were patient and encouraging, and my baby received the warmest welcome in the NICU-grade nursery.",
  },
  {
    id: "t3",
    name: "Mohammed Farhan",
    location: "Noida",
    treatment: "Knee Replacement",
    rating: 5,
    quote:
      "After years of knee pain I could barely climb stairs. Dr. Arjun Nair performed a total knee replacement, and within three weeks I was walking without support. The physiotherapy department deserves special praise.",
  },
  {
    id: "t4",
    name: "Lakshmi Narayan",
    location: "Faridabad",
    treatment: "Stroke Emergency",
    rating: 5,
    quote:
      "When my husband suffered a stroke at 2 AM, the Vivek Hospital emergency team acted within minutes. The golden-hour treatment saved his life, and today he has fully recovered. An exceptional stroke unit.",
  },
  {
    id: "t5",
    name: "Preeti Malhotra",
    location: "New Delhi",
    treatment: "Laparoscopic Gallbladder Surgery",
    rating: 5,
    quote:
      "Booked an appointment online on Sunday evening and met the surgeon on Monday morning. My laparoscopic surgery was done the same week, and I was back home in 24 hours. Seamless, transparent billing too.",
  },
  {
    id: "t6",
    name: "Jagdish Prasad",
    location: "Dwarka",
    treatment: "Diabetes Management Program",
    rating: 4,
    quote:
      "The diabetology team put me on a structured 90-day program with diet plans and follow-ups. My HbA1c dropped from 9.2 to 6.8 without heavy medication. Very practical advice, no false promises.",
  },
];

// ---------------- Key procedures (mirroring ILS-style procedure highlights) ----------------

export const KEY_FEATURES = [
  {
    icon: "siren",
    title: "24×7 Emergency & Trauma",
    desc: "Rapid-response emergency team with ambulance fleet average pickup under 12 minutes.",
  },
  {
    icon: "monitor-dot",
    title: "Advanced Cath Lab",
    desc: "Flat-panel digital cath lab for angiography, angioplasty and pacemaker implants.",
  },
  {
    icon: "scan-line",
    title: "Modular Operation Theatres",
    desc: "Four HEPA-filtered modular OTs with laminar airflow and robotic-assisted surgery.",
  },
  {
    icon: "microscope",
    title: "NABL-grade Diagnostics",
    desc: "In-house pathology lab, MRI, CT and digital X-ray with same-day reports.",
  },
];

export const STATS = [
  { value: "150+", label: "Hospital Beds" },
  { value: "60+", label: "Expert Doctors" },
  { value: "12", label: "Speciality Departments" },
  { value: "1.2 Lakh+", label: "Patients Treated / Year" },
];
