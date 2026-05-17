/**
 * Site-wide data constants for JG University.
 *
 * This file centralises all textual content, menu items, programme lists,
 * faculty info, partner names, and contact details so that sections
 * can import structured data instead of hardcoding strings.
 */

export const siteConfig = {
  name: "JG University",
  tagline: "Excellence by Choice",
  description:
    "JG University is a New Age Tech-Driven University offering programmes that evolve as per future industry demand, enabling students to transition into employment or self-employment seamlessly.",
  founded: "Sponsored by ASIA Charitable Trust — in education since 1965",
  contact: {
    address:
      "ASIA Campus, Drive In Rd, Thaltej, Ahmedabad-380054, Gujarat, India.",
    emails: ["connect@jguni.in", "admission@jguni.in"],
    phones: ["+91 7567 7567 58/59"],
  },
};

export const navLinks = [
  { label: "Programmes", href: "#programmes", hasDropdown: true },
  { label: "Campus", href: "#campus" },
  { label: "Industry Linkage", href: "#" },
  { label: "Collaborations", href: "#" },
  { label: "Discover Us", href: "#", hasDropdown: true },
  { label: "Media", href: "#" },
  { label: "Career", href: "#" },
  { label: "Contact Us", href: "#contact" },
];

export const programmeCategories = [
  {
    title: "Undergraduate",
    description: "BBA, B.Com, BCA, B.Tech & more",
    color: "from-primary to-primary-light",
  },
  {
    title: "Postgraduate",
    description: "MBA, MCA, M.Com, MSc & more",
    color: "from-accent-dark to-accent",
  },
  {
    title: "Doctoral",
    description: "Ph.D in multiple disciplines",
    color: "from-primary-dark to-primary",
  },
  {
    title: "Certificate Courses",
    description: "Short-term professional courses",
    color: "from-accent to-accent-light",
  },
];

export const strengths = [
  {
    icon: "GitBranch",
    title: "Interdisciplinary Approach",
    description:
      "Students from a wide range of backgrounds connect, ideate and solve problems with different conceptual structures and methods of understanding.",
  },
  {
    icon: "GraduationCap",
    title: "Immersive & Experiential Learning",
    description:
      "Exposure to real-life projects to develop hands-on expertise through industry collaborations and practical training.",
  },
  {
    icon: "Brain",
    title: "Whole Brain Learning Pedagogy",
    description:
      "Pedagogy that empowers learners to acquire future-proof technical skills and moulds them into creative thinkers.",
  },
  {
    icon: "Presentation",
    title: "Faculty from Academia & Industry",
    description:
      "Inspiration by dynamic, brilliant scholars with vast academic knowledge and real-world experience.",
  },
];

export const leaders = [
  {
    name: "M.P Chandran",
    role: "President, JG University",
    bio: "M.P Chandran is a postgraduate in management, with more than 30 years of experience in senior and board-level positions in public and private sectors in India and abroad. He is the Chairperson of the Education Task Force, Gujarat Chamber of Commerce and Industry, and the chairman of ASIA Charitable Trust (ACT).",
    cta: "View President's Message",
  },
  {
    name: "Dr. CA Achyut Dani",
    role: "Director-General and Provost, JG University",
    bio: "Dr. CA Achyut Dani has more than 21 years of experience and expertise in academics and industry. He holds a doctorate in management and commerce and is also a research guide. He has been a fellow member of CRET of the Institute of Chartered Accountants of India.",
    cta: "View DG's Message",
  },
];

export const facultyMembers = [
  { name: "Suganya Gunasekar", department: "School of Computing" },
  { name: "Dr. Namika Patel", department: "School of Management" },
  { name: "Dr. Hitesh Harwani", department: "School of Management" },
];

export const partners = ["ISRO", "Yudiz", "DEV", "Aventure Systems", "Samyak"];

export const campusFeatures = [
  { icon: "Cpu", label: "IIoT Lab" },
  { icon: "FlaskConical", label: "R&D + Incubation" },
  { icon: "BookOpen", label: "Tech-enabled Library" },
  { icon: "Wifi", label: "Wi-Fi Enabled Campus" },
];

export const salientFeatures = [
  "National Education Policy (NEP) 2020 & UGC Compliant Programmes",
  "Faculty Members with Industry Experience and Academic Expertise",
  "Collaboration with Foreign Universities for Curriculum, Delivery, and Student Exchange",
  "Hands-on Experience using Industry Use-Cases and Emerging Tech",
  "Full Pay On-The-Job Training Opportunities",
  "Cross-Cultural and Cross-Sectoral Internships",
  "Course-Embedded Capstone Projects",
  "24×7 Accessibility of Facilities to Students and Faculty Members",
];

export const schools = [
  {
    name: "School of Management",
    programmes: [
      "BBA (Hons) — 4 years, 8 semesters",
      "iMBA — 5 years, 10 semesters",
      "iMBA — Global Business — 5 years",
      "BBA (Hons) — International Trade & Finance",
      "MBA — 2 years, 4 semesters",
    ],
  },
  {
    name: "School of Investigative & Applied Sciences",
    programmes: [
      "iM.Sc. — Forensic Science — 5 years",
      "iM.Sc. — Cyber Security & Digital Forensics",
      "iM.Sc. — Reproductive Biology",
      "M.Sc. — Cyber Security & Digital Forensics",
      "M.Sc. — Forensic Science & Technology",
    ],
  },
  {
    name: "School of Engineering",
    programmes: [
      "B.Tech — CSE — 4 years",
      "B.Tech — IT — 4 years",
      "B.Tech — AI & DS — 4 years",
      "B.Tech — AI & ML — 4 years",
      "B.Tech — CE — 4 years",
    ],
  },
  {
    name: "School of Commerce",
    programmes: [
      "B.Com (Hons) — 4 years",
      "B.Com (Hons) with ACCA — 4 years",
      "M.Com (Hons) — 2 years",
      "M.Com (Hons) — International Accounting",
    ],
  },
  {
    name: "School of Law",
    programmes: ["LL.M. — 2 years", "LL.B. — 3 years"],
  },
  {
    name: "School of Design",
    programmes: [
      "B.Design — UI/UX — 3 years",
      "B.Design (Hons) — UI/UX — 4 years",
      "B.Design — Game Design — 3 years",
      "B.Design (Hons) — Game Design — 4 years",
    ],
  },
  {
    name: "School of Emerging Technology",
    programmes: [
      "Metaverse",
      "Data Science, AI-ML",
      "Mobile Applications",
      "Blockchain",
      "Cyber Security",
      "Digital Marketing",
    ],
  },
  {
    name: "School of Aviation & Hospitality",
    programmes: [
      "iMBA — Aviation, Hospitality & Travel",
      "iMCA — Aviation, Hospitality & Travel",
      "MBA — Aviation, Hospitality & Travel",
      "MCA — Aviation, Hospitality & Travel",
    ],
  },
];

export const testimonials = [
  {
    name: "Parth Rupareliya",
    role: "Art Director",
    quote:
      "I am honored to share my experience as an alumnus of JG. My time at JG was one of my most fulfilling and life-changing experiences. They offer an exceptional academic curriculum that emphasises both theoretical and practical learning. The faculty members are highly experienced and knowledgeable in their respective fields.",
  },
];

export const socialLinks = [
  { platform: "Facebook", href: "#" },
  { platform: "Instagram", href: "#" },
  { platform: "Twitter", href: "#" },
  { platform: "LinkedIn", href: "#" },
  { platform: "YouTube", href: "#" },
];
