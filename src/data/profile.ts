/**
 * Central place for identity, links, and editable contact details.
 *
 * Set NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_CONTACT_ENDPOINT in your environment
 * (see .env.example and README.md).
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const profile = {
  name: "Harikrishnan V",
  shortName: "Hari",
  brand: "HARI.DEV",
  role: "AI/ML Enthusiast · Full Stack Developer",
  tagline: "Designed with curiosity. Built with code.",

  hero: {
    eyebrow: "HELLO, WORLD! I'M",
    name: "HARIKRISHNAN V.",
    description:
      "I build intelligent applications, explore emerging technologies, and turn creative ideas into meaningful digital experiences.",
    supporting: "AI/ML Enthusiast | Full Stack Developer",
  },

  about: {
    title: "Curiosity drives everything I build.",
    paragraphs: [
      "Hey! I'm Harikrishnan V (Hari), a Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at KGiSL Institute of Technology.",
      "I'm a passionate developer who loves turning ideas into functional digital experiences. My interests span AI & Machine Learning, Full Stack Development, Software Engineering, and Data Science.",
      "I work with technologies like Python, Java, JavaScript, React.js, Next.js, Django, and modern development tools to build applications that solve practical problems.",
      "From developing full-stack platforms and machine learning experiments to designing desktop applications and intelligent prototypes, I enjoy exploring technology from different perspectives.",
      "I believe the best way to learn technology is by building real projects, experimenting with new ideas, and continuously challenging myself.",
    ],
    philosophy: "Think creatively. Code intelligently. Build something meaningful.",
    highlights: [
      {
        number: "01",
        title: "BUILD",
        text: "Turning ideas into working applications.",
      },
      {
        number: "02",
        title: "EXPLORE",
        text: "Learning emerging technologies and new concepts.",
      },
      {
        number: "03",
        title: "CREATE",
        text: "Designing meaningful digital experiences.",
      },
    ],
  },

  github: {
    username: "harikrish-8",
    url: "https://github.com/harikrish-8",
    description:
      "Every repository represents an experiment, a lesson, or an idea brought to life.",
  },

  email: "harikrishnangold08@gmail.com",

  linkedin: "https://www.linkedin.com/in/harikrishnan-v-2k08",

  /**
   * Optional JSON endpoint for the contact form (Formspree, Basin, your own API).
   * It should accept POST { name, email, subject, message } and return a 2xx status.
   */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "",

  siteUrl: rawSiteUrl.replace(/\/+$/, ""),

  resumeUrl: "/resume",

  education: {
    institution: "KGiSL Institute of Technology",
    degree: "Bachelor of Engineering (B.E.)",
    department: "Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    status: "Undergraduate",
  },

  contact: {
    title: "HAVE AN IDEA? LET'S BUILD IT.",
    description:
      "I'm always interested in exploring new ideas, connecting with developers, and working on meaningful technology projects.",
  },
} as const;

export const navigation = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Stack", href: "#stack", id: "stack" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export type NavigationItem = (typeof navigation)[number];
