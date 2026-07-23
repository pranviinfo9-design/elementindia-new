import { getServiceHeroImage } from "@/lib/content/images";
import { homeImages } from "@/lib/content/home-images";
import { BRAND_NAME, CONTACT_EMAIL, PHONE_PRIMARY } from "@/lib/brand";

export const homeHero = {
  badge: `// WELCOME TO ${BRAND_NAME}`,
  title: "SMART SECURITY FOR HOMES, OFFICES & COMMERCIAL SPACES",
  description:
    "CCTV, smart locks, biometric access, video door phones, and fire safety solutions for homes, offices, and commercial spaces.",
  primaryCta: { label: "More About Us!", href: "/about-us" },
  secondaryCta: { label: "Our Services", href: "/our-services" },
  slides: [
    {
      image: homeImages.hero.cctv,
      alt: "Security monitoring and CCTV surveillance",
    },
    {
      image: homeImages.hero.accessControl,
      alt: "Access control and smart security systems",
    },
    {
      image: homeImages.hero.itInfra,
      alt: "IT and network infrastructure security",
    },
  ],
  phone: PHONE_PRIMARY,
  email: CONTACT_EMAIL,
};

export const homeServicesSection = {
  badge: "// OUR SERVICES",
  title: "Trusted",
  titleHighlight: "Security",
  titleSuffix: "Solutions For Every Space",
  description:
    "Complete security services for homes, offices, commercial spaces, schools, clinics, warehouses, and industrial facilities, including CCTV, biometric access, smart door systems, fire safety, and networking infrastructure.",
};

export const homeServiceCards = [
  {
    slug: "access-control-system",
    title: "Face ID & Access Control",
    tags: ["FACE ID", "SMART ENTRY"],
    image: getServiceHeroImage("access-control-system"),
  },
  {
    slug: "cctv-system",
    title: "CCTV Surveillance",
    tags: ["LIVE VIEW", "NIGHT VISION"],
    image: getServiceHeroImage("cctv-system"),
  },
  {
    slug: "visitor-management",
    title: "Visitor & Door Entry",
    tags: ["VIDEO DOOR PHONE", "SECURE LOG"],
    image: getServiceHeroImage("visitor-management"),
  },
  {
    slug: "fire-alarm-system",
    title: "Fire Alarm Safety",
    tags: ["ALERT PRO", "SAFE ZONE"],
    image: getServiceHeroImage("fire-alarm-system"),
  },
  {
    slug: "network-management",
    title: "Smart Locks & Networking",
    tags: ["SMART LOCK", "DATA SAFE"],
    image: getServiceHeroImage("network-management"),
  },
];

export const homeFeaturesSection = {
  badge: "// OUR FEATURE",
  titlePrefix: "Smart Security",
  titleHighlight: "Key Features",
  titleSuffix: "Solutions",
};

export const homeFeatures = [
  {
    title: "Smart CCTV With Remote Monitoring",
    description:
      "View live footage, playback recordings, and receive alerts from your phone or desktop for homes, offices, shops, and multi-site businesses.",
    icon: "vision" as const,
  },
  {
    title: "Biometric, Face ID & Smart Door Access",
    description:
      "Secure important entry points with face recognition, fingerprint devices, RFID readers, smart door locks, and attendance systems.",
    icon: "night" as const,
  },
  {
    title: "Reliable Hardware For Indoor & Outdoor Use",
    description:
      "We deploy weather-ready cameras, locks, sensors, and access devices designed to perform reliably in residential and commercial environments.",
    icon: "weather" as const,
  },
];

export const homeAboutSection = {
  badge: `// ABOUT ${BRAND_NAME}`,
  titlePrefix: "Elemen India",
  titleMid: "Security Solutions For",
  titleSuffix: "Modern Spaces",
  description:
    "Elemen India provides complete electronic security systems for homes, offices, commercial complexes, retail stores, clinics, warehouses, and industrial sites. From CCTV and smart locks to face ID access control, door automation, fire alarms, and AMC support, we help clients build safer and smarter spaces.",
  checklist: [
    "CCTV, NVR setup, remote viewing, and playback",
    "Face ID, biometric attendance, access control, and smart locks",
    "Video door phones, fire alarms, and professional installation support",
  ],
  cta: { label: "About Company", href: "/about-us" },
  mainImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80",
  sideImage: homeImages.hero.accessControl,
};

export const homeProductsSection = {
  titlePrefix: "Smart",
  titleHighlight: "Products",
  titleSuffix: "For Total Security",
  description:
    "Explore CCTV cameras, smart door locks, biometric and face ID devices, video door phones, attendance machines, alarm accessories, and other security hardware selected for dependable daily use.",
};

export const homePortfolioSection = {
  badge: "// OUR WORK",
  titlePrefix: "Our Portfolio Of",
  titleHighlight: "Security",
  titleSuffix: "Projects",
};

export const homePortfolioItems = [
  {
    id: "p1",
    image: "https://images.unsplash.com/photo-1557597774-9d073472dbfc?w=800&q=80",
    alt: "Outdoor security camera installation",
    showView: false,
  },
  {
    id: "p2",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
    alt: "Mobile CCTV monitoring",
    showView: true,
    href: "/our-services/cctv-system",
  },
  {
    id: "p3",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    alt: "Professional security installation",
    showView: false,
  },
  {
    id: "p4",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    alt: "Solar powered security camera",
    showView: false,
  },
  {
    id: "p5",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    alt: "Indoor dome camera in corridor",
    showView: false,
  },
  {
    id: "p6",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
    alt: "Multi-camera security pole",
    showView: false,
  },
];

export const homeSupportSection = {
  badge: "// OUR SUPPORT",
  titlePrefix: BRAND_NAME,
  titleHighlight: "24/7",
  titleSuffix: "Reliable Technical Support",
  description:
    "Our support team helps keep CCTV, smart locks, biometric systems, access control devices, and fire safety installations running smoothly with quick assistance, maintenance, troubleshooting, and upgrades.",
  features: [
    {
      title: "Security System Installation",
      description: "Professional setup of CCTV, video door phones, smart locks, access control, and related safety systems.",
      icon: "cctv" as const,
    },
    {
      title: "Managed Entry Security",
      description: "Controlled access for offices, commercial buildings, homes, and restricted areas using biometric and face ID devices.",
      icon: "lock" as const,
    },
  ],
  image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80",
  cta: { label: "Contact Now", href: "/contact-us" },
};

export const homeCctvExperienceSection = {
  badge: "// QUICK AND EASY",
  titlePrefix: "Bringing",
  titleCctv: "Smart",
  titleCamera: "Security",
  titleSuffix: "Systems To You",
  description:
    "We design practical security setups with CCTV, access control, face ID, smart locks, and video door systems that are easy to use, professionally installed, and tailored for residential, office, and commercial properties.",
  dayImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
  nightImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=900&q=80&sat=-100",
  cameraImage: "https://images.unsplash.com/photo-1558002038-1055907df827?w=400&q=80",
  stats: [
    { label: "Safer Entry & Monitoring Coverage", value: 75 },
    { label: "Smart Security Device Integration", value: 90 },
  ],
  cta: { label: "About Company", href: "/about-us" },
};

export const homeWhyChooseSection = {
  badge: "// WHY CHOOSE US",
  titlePrefix: "Smart",
  titleHighlight: "Security.",
  titleSuffix: "Powerful Capabilities.",
  centerImage: "/door%20lock/lock2_800x-removebg-preview.png",
  centerImageAlt: "Smart door lock with fingerprint and keypad access",
  features: [
    { title: "Real-Time Monitoring", description: "Watch live CCTV feeds and site activity from anywhere.", icon: "monitor" as const },
    { title: "Motion & Intrusion Alerts", description: "Get instant notifications for suspicious movement and entry events.", icon: "motion" as const },
    { title: "Alarm & Fire Integration", description: "Connect cameras, sensors, alarms, and safety systems in one setup.", icon: "alarm" as const },
    { title: "Remote Device Control", description: "Manage cameras, locks, and access permissions on the go.", icon: "remote" as const },
    { title: "Secure Backup & Records", description: "Protect important footage and attendance logs with reliable storage options.", icon: "cloud" as const },
    { title: "Centralized Multi-Site View", description: "Monitor multiple cameras and locations from one dashboard.", icon: "grid" as const },
  ],
};

export const homeFaqSection = {
  badge: "// FREQUENTLY ASKED QUESTIONS",
  titlePrefix: "Answers To Regular",
  titleHighlight: "Customer",
  titleSuffix: "Questions",
  emergencyLabel: "We always take care of your security",
  emergencyTitle: "24/7 Emergency",
};

export const homeFaqs = [
  {
    id: "01",
    question: "What Security Products Do You Supply And Install?",
    answer:
      "We supply and install CCTV cameras, NVR/DVR systems, smart door locks, biometric and face ID attendance devices, video door phones, access control systems, fire alarms, and other related electronic security products.",
  },
  {
    id: "02",
    question: "Do You Provide Security Solutions For Homes And Offices?",
    answer:
      "Yes. We design and install solutions for apartments, villas, offices, shops, commercial buildings, warehouses, clinics, schools, and industrial sites based on the entry points, coverage needs, and budget of each location.",
  },
  {
    id: "03",
    question: "Can You Install Face ID, Biometric, And Smart Door Lock Systems?",
    answer:
      "Yes. We install biometric attendance machines, face recognition access control, RFID readers, door locks, magnetic locks, and smart door solutions for both residential and commercial entry management.",
  },
  {
    id: "04",
    question: "Will I Be Able To Monitor My Security System Remotely?",
    answer:
      "Yes. Most of our CCTV and smart security systems can be configured for remote viewing, event alerts, user access management, and playback through mobile apps or desktop software.",
  },
  {
    id: "05",
    question: "Do You Also Offer Maintenance And AMC Support?",
    answer:
      "Yes. We provide maintenance, troubleshooting, upgrades, and AMC support to keep CCTV, access control, smart locks, and related systems performing reliably over time.",
  },
];

export const homeTestimonialsSection = {
  badge: "// OUR TESTIMONIALS",
  titlePrefix: "Our Customers Share Their",
  titleHighlight: "Success Stories",
  rating: "4.8/5",
  reviewCount: "Based on 250+ reviews",
};

export const homeTestimonials = [
  {
    id: 1,
    name: "Rajesh Kulkarni",
    role: "Facility Manager",
    avatar: "RK",
    color: "#ef4444",
    text: "We hired Elemen India for CCTV, access control, and smart door entry for our office. The system is cleanly installed, easy to monitor, and backed by prompt technical support whenever we need it.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Operations Head",
    avatar: "PS",
    color: "#3b82f6",
    text: "Their team set up face ID attendance, CCTV cameras, and visitor access for our commercial site. The installation quality, training, and AMC response have been excellent from day one.",
  },
  {
    id: 3,
    name: "Amit Desai",
    role: "Plant Engineer",
    avatar: "AD",
    color: "#6366f1",
    text: "From perimeter surveillance to fire alarm integration and controlled entry points, Elemen India delivered a complete security package for our facility on time and with strong after-sales support.",
  },
];

export const homeStatsSection = {
  items: [
    { title: "Security Devices Installed", value: "130+", note: "CCTV, locks, access control, and related systems deployed with care." },
    { title: "Sites Protected", value: "99%", note: "Homes, offices, and commercial clients trust our security expertise." },
    { title: "Monitoring & Support Hours", value: "10K", note: "Reliable assistance helps keep systems secure and operational." },
  ],
};

export const homeNewsSection = {
  badge: "// LATEST NEWS",
  titlePrefix: "The Latest In",
  titleHighlight: "S",
  titleMid: "ecurity Tech And News",
  author: BRAND_NAME,
  authorRole: "Administrator",
};

export const homeNewsFallback = [
  {
    id: "news-1",
    slug: "outdoor-cctv-essential",
    title: "Why Smart CCTV And Door Security Matter For Modern Properties",
    excerpt: "A connected setup of cameras, smart locks, and alerts gives homes and businesses stronger everyday protection.",
    category: "TECHNOLOGY",
    imageUrl: "https://images.unsplash.com/photo-1557597774-9d073472dbfc?w=800&q=80",
    publishedAt: "2025-09-24T00:00:00.000Z",
    featured: false,
  },
  {
    id: "news-2",
    slug: "control-panels-cctv",
    title: "How Access Control And Face ID Improve Office Security",
    excerpt: "Biometric entry and centralized permissions help teams manage visitors, staff access, and sensitive zones more safely.",
    category: "PROTECTION",
    imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
    publishedAt: "2025-09-23T00:00:00.000Z",
    featured: true,
  },
  {
    id: "news-3",
    slug: "dome-cctv-business",
    title: "Choosing Smart Locks, Video Door Phones, And CCTV For Safer Entry",
    excerpt: "Learn how to combine smart entry devices with surveillance for offices, homes, and commercial properties.",
    category: "MONITORING",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    publishedAt: "2025-09-23T00:00:00.000Z",
    featured: false,
  },
];
