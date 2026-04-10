export type NavItem = {
  label: string;
  href: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type TeamMember = {
  name: string;
  specialty: string;
  image: string;
};

export type Service = {
  title: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
};

export const siteContent = {
  companyName: "Medicare.ET",
  logoUrl:
    "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/Medicare-Banner-Idea-3.png",
  heroImageUrl:
    "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.29.49-1.jpg",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "Nexlink Healthcare",
    title: "Quality, Affordable Treatment in India",
    description:
      "We help East African patients access trusted hospitals in India with end-to-end support, transparent guidance, and clear communication.",
    primaryCta: { label: "Apply for Treatment", href: "/contact" },
    secondaryCta: { label: "View Process", href: "/#process" },
  },
  trustPoints: [
    "Treatment coordination from first call to recovery",
    "Support for travel planning and hospital matching",
    "Clear communication, realistic expectations, and follow-up care",
  ],
  process: [
    {
      title: "Assessment Before Travel",
      description:
        "We review your medical details and help shortlist the best treatment options before you travel.",
    },
    {
      title: "Travel Arrangements",
      description:
        "We guide your visa, airport pickup, accommodation, and hospital scheduling to reduce stress.",
    },
    {
      title: "Treatment Planning",
      description:
        "Our team coordinates with partner hospitals and doctors to finalize an efficient treatment plan.",
    },
    {
      title: "Start Your Treatment",
      description:
        "You begin treatment with dedicated on-ground support and clear updates for you and your family.",
    },
  ] satisfies ProcessStep[],
  services: [
    {
      title: "Hospital Matching",
      description: "Connect with trusted hospitals based on your condition and budget.",
    },
    {
      title: "Medical Opinion",
      description: "Get structured second opinions and treatment pathways from specialists.",
    },
    {
      title: "Travel and Stay",
      description: "Plan travel, accommodation, and appointments in one coordinated process.",
    },
    {
      title: "Post-treatment Support",
      description: "Receive follow-up guidance after discharge and return travel.",
    },
  ] satisfies Service[],
  team: [
    {
      name: "Bharath Barani",
      specialty: "CEO and Founder",
      image: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.26-1-300x300.jpg",
    },
    {
      name: "Meron Mengesha",
      specialty: "Head (Patient Services)",
      image: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.09-1-300x300.jpg",
    },
    {
      name: "Jason Peters",
      specialty: "Country Director - Ethiopia",
      image: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.21-1-300x300.jpg",
    },
  ] satisfies TeamMember[],
  testimonials: [
    {
      quote:
        "They made everything clear from Ethiopia to hospital admission in India. Our family felt supported at every step.",
      name: "Patient Family",
      role: "Cardiac Care Journey",
    },
    {
      quote:
        "The process was transparent and organized. We got the right hospital quickly and avoided delays.",
      name: "Returning Patient",
      role: "Orthopedic Treatment",
    },
  ] satisfies Testimonial[],
  gallery: [
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.29.49-1-300x300.jpg", alt: "Gallery image 1" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.04-1-300x300.jpg", alt: "Gallery image 2" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.09-1-300x300.jpg", alt: "Gallery image 3" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.14-1-300x300.jpg", alt: "Gallery image 4" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.18-1-300x300.jpg", alt: "Gallery image 5" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.21-1-300x300.jpg", alt: "Gallery image 6" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.24-1-300x300.jpg", alt: "Gallery image 7" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.26-1-300x300.jpg", alt: "Gallery image 8" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.30-1-300x300.jpg", alt: "Gallery image 9" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.33-1-300x300.jpg", alt: "Gallery image 10" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.35-1-300x300.jpg", alt: "Gallery image 11" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.38-1-300x300.jpg", alt: "Gallery image 12" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.30.40-1-300x300.jpg", alt: "Gallery image 13" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.54.42-1-300x300.jpg", alt: "Gallery image 14" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-02.54.42-300x300.jpg", alt: "Gallery image 15" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.07.50-300x300.jpg", alt: "Gallery image 16" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.07.54-300x300.jpg", alt: "Gallery image 17" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.07.57-300x300.jpg", alt: "Gallery image 18" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.08.00-300x300.jpg", alt: "Gallery image 19" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.08.04-300x300.jpg", alt: "Gallery image 20" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.08.07-300x300.jpg", alt: "Gallery image 21" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-03.08.10-300x300.jpg", alt: "Gallery image 22" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/2024-09-22-05.34.23-300x300.jpg", alt: "Gallery image 23" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/IMG_2154-300x300.jpg", alt: "Gallery image 24" },
    { src: "https://nexlinkhealthcare.com/wp-content/uploads/2024/09/IMG_2155-300x300.jpg", alt: "Gallery image 25" },
  ] satisfies GalleryItem[],
  hospitals: [
    "Kauvery Hospital",
    "Rela Institute",
    "MGM Healthcity",
    "MGM Cancer Institute",
    "Apollo Proton Cancer Centre",
    "Max Healthcare",
    "Apollo Hospital",
  ],
  footerLinks: [
    { label: "About Us", href: "/about" },
    { label: "Our Process", href: "/#process" },
    { label: "Our Services", href: "/services" },
    { label: "Our Team", href: "/about#team" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavItem[],
};
