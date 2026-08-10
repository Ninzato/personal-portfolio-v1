export type AvailabilityStatus = "open" | "limited" | "unavailable";

export interface NavigationItem {
  name: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  role: string;
  image: string | null;
  imageAlt?: string;
  overview: string;
  transparencyNote?: string;
  clientContext?: string;
  branchPilot?: string;
  primaryChallenge?: string;
  outcome?: string;
  requiredContext?: string;
  highlights: string[];
  technologies: string[];
  isPrivateCode?: boolean;
  privateCodeLabel?: string;
  liveUrl?: string;
  liveUrlLabel?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface ContributionGroup {
  heading: string;
  description: string;
}

export interface ExperienceItem {
  company: string;
  title: string;
  period: string;
  overview: string;
  contributionGroups: ContributionGroup[];
  technologies: string[];
}

export const portfolioContent = {
  availability: {
    status: "open" as AvailabilityStatus,
  },

  contact: {
    whatsappNumber: "+62822-5378-5252",
    email: "ridzakalimanto@gmail.com",
    githubUrl: "https://github.com/Ninzato",
    linkedinUrl: "https://linkedin.com/in/ridza-kalimanto",
    location: "Remote worldwide",
    languages: "Indonesian, Malay, and English",
    pricing: "Project-based pricing",
    defaultWhatsAppMessage: "Hi Ridza, I found your portfolio and would like to discuss a web development project.",
  },

  primaryNavigation: [
    { name: "Work", href: "#work" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ] as NavigationItem[],

  hero: {
    heading: "I build practical web applications for growing businesses.",
    supportingCopy: "From dashboards and admin panels to Point of Sale systems and internal tools, I turn real operational needs into software that is clear, reliable, and easy to use.",
    identityLine: "I’m Ridza, a freelance web developer working remotely with clients in Indonesian, Malay, and English.",
    capabilities: [
      "Point of Sale",
      "Dashboards",
      "Admin panels",
      "Internal systems",
    ],
  },

  projects: [
    {
      id: "komo-pos",
      title: "Komo POS",
      category: "Point of Sale System",
      role: "Frontend Developer",
      image: "/komo-pos.png", // Set to null until screenshot file is provided (e.g. "/komo-pos-preview.png")
      imageAlt: "Komo POS multi-branch café cashier and operations interface",
      overview: "A multi-branch café system created to replace a difficult off-the-shelf Point of Sale platform and make everyday operations easier for cashiers, supervisors, and management.",
      clientContext: "Komo is a café with three branches in Malaysia. The client previously used StoreHub, which was difficult to use and provided insufficient support for their operational needs.",
      transparencyNote: "Built by a small team using Forkiva as the initial foundation, then adapted to Komo’s operational workflows. I owned the frontend implementation across the cashier, administration, reporting, online-ordering, payment, and real-time experiences.",
      branchPilot: "The system was piloted and used at the Taman Tun Dr Ismail (TTDI) branch by cashiers, supervisors, and the business owner.",
      primaryChallenge: "The client began with evolving requirements rather than a fixed product specification, so the team continuously translated operational feedback into clearer workflows and product decisions.",
      outcome: "The system supported smoother day-to-day operations during its branch pilot.",
      highlights: [
        "Multi-branch operational interface",
        "Real-time waiter call workflow",
        "Payment and receipt flow",
        "Online ordering integration",
        "Requirement discovery and iterative workflow design",
      ],
      technologies: ["Vue", "Vuetify", "Laravel", "Laravel Reverb"],
      isPrivateCode: true,
      privateCodeLabel: "Private source code",
    },
    {
      id: "align-cv",
      title: "AlignCV",
      category: "Software as a Service Platform",
      role: "Full-stack Developer",
      image: "/align-cv.png",
      imageAlt: "Original AlignCV version one curriculum vitae analysis interface",
      overview: "The original version of an Artificial Intelligence-powered Curriculum Vitae analysis platform built end to end for a freelance client.",
      requiredContext: "The screens shown represent the original version I designed and developed. The product has since evolved under a different development team.",
      highlights: [
        "Artificial Intelligence-assisted Curriculum Vitae analysis",
        "Stripe payment and subscription flow",
        "Full-stack implementation",
        "Authentication and deployment",
        "Product built independently from concept to launch",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Stripe", "Supabase"],
      liveUrl: "https://aligncv.com",
      liveUrlLabel: "Visit current product",
    },
  ] as Project[],

  services: [
    {
      id: "dashboards",
      title: "Dashboards & Admin Panels",
      description: "Clear interfaces for managing business data, teams, content, transactions, and daily operations.",
      iconName: "LayoutDashboard",
    },
    {
      id: "pos-systems",
      title: "Point of Sale & Operational Systems",
      description: "Custom cashier and operational workflows designed around how a business actually works.",
      iconName: "Receipt",
    },
    {
      id: "internal-apps",
      title: "Internal Web Applications",
      description: "Purpose-built tools that replace repetitive manual processes and disconnected spreadsheets.",
      iconName: "Cpu",
    },
  ] as Service[],

  process: {
    heading: "How I Work",
    subheading: "A simple, collaborative process designed to bring clarity to every phase of building software.",
    stages: [
      {
        step: "01",
        title: "Discuss",
        description: "Understand the business, the users, and the operational problem.",
      },
      {
        step: "02",
        title: "Plan",
        description: "Turn rough ideas or existing requirements into a practical scope and workflow.",
      },
      {
        step: "03",
        title: "Build",
        description: "Develop the application iteratively with clear feedback points.",
      },
      {
        step: "04",
        title: "Launch",
        description: "Deploy the product and support the transition into real use.",
      },
    ] as ProcessStage[],
    inputFlexibility: "Whether you have a rough initial idea, existing requirements, existing design files, or an existing application needing continued development, I can structure a project that fits.",
    hostingNote: "Deployment can be handled end to end. Infrastructure, domain, and third-party service costs are paid directly by the client.",
    maintenanceNote: "Ongoing technical support and maintenance can be arranged following a successful launch.",
  },

  experience: [
    {
      company: "Mandaya Royal Hospital Puri",
      title: "Frontend Developer",
      period: "Jan 2025 – Nov 2025",
      overview: "Contributed to critical hospital operations software, patient health platforms, and interactive client applications involving authenticated workflows and complex application state.",
      contributionGroups: [
        {
          heading: "Core Hospital Operations System",
          description: "Maintained and extended a legacy internal system supporting essential hospital operations, including production hotfixes and new frontend features.",
        },
        {
          heading: "Patient Health Results Platform",
          description: "Built frontend flows from Figma designs for a platform intended to help clinical teams manage and deliver patient examination results.",
        },
        {
          heading: "Interactive Lobby Video Platform",
          description: "Took over and maintained an interactive touchscreen video application used in the hospital lobby to present patient testimonial content.",
        },
      ],
      technologies: ["Vue 2", "Vue 3", "XState", "Keycloak"],
    },
  ] as ExperienceItem[],

  about: {
    heading: "About Me",
    greeting: "👋 Hi, I’m Ridza!",
    storyParagraph1: "I originally got into technology because I wanted to become a hacker. Somewhere between building personal computers, playing games, and learning how the web works, I found the thing that stuck: building software people actually use.",
    storyParagraph2: "Today, I enjoy turning messy business requirements into clear application flows. I care about the frontend experience, but I also think about the data, rules, integrations, and operational details that make the product useful in the real world.",
    identityNote: "When you see Ninzato online, that's me 🥷",
    profilePhoto: "/profilePhoto.jpg",
  },

  contactSection: {
    heading: "Have a business workflow that needs better software?",
    copy: "Tell me what is slowing your team down, what you are trying to build, or what your current system gets wrong. I can start from a rough idea and shape it into a practical project.",
    whatsappActionLabel: "Discuss a project on WhatsApp",
    emailActionLabel: "Send an email",
  },
};

/**
 * Safely generates a WhatsApp URL using the centralized phone number and optional message.
 * Normalizes international phone numbers to digits only so wa.me receives a clean digit string.
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const rawNumber = portfolioContent.contact.whatsappNumber;
  const cleanNumber = rawNumber.replace(/\D/g, "");
  const message = customMessage || portfolioContent.contact.defaultWhatsAppMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates mailto link for email contact.
 */
export function getEmailUrl(): string {
  return `mailto:${portfolioContent.contact.email}`;
}
