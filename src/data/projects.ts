export interface Project {
  name: string;
  type: string;
  description: string;
  tags: string[];
  url?: string;
}

export const projects: Project[] = [
  {
    name: "NAVIRA",
    type: "Capstone",
    description:
      "A geolocation-based automobile rental reservation system with online reservations and real-time vehicle availability and location tracking, made up of a web app, an API and a mobile app.",
    tags: ["React", "TypeScript", "ASP.NET Core", "React Native", "PostGIS"],
  },
  {
    name: "Team Portfolio Website",
    type: "Academic group project",
    description:
      "Collaborated with a team on a multi-page portfolio website, independently handling the UI design and component development.",
    tags: ["React", "Tailwind CSS"],
    url: "https://kupal-dev.vercel.app/",
  },
  {
    name: "Online Tuition Payment Portal",
    type: "Personal project",
    description:
      "A responsive student payment portal with a fee breakdown dashboard, multiple payment methods (GCash, Maya, BDO, BPI, Over the Counter) and payment history tracking.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    url: "https://geraldfranz.github.io/Online-Tuition-Payment/login.html",
  },
  {
    name: "Personal Portfolio Website",
    type: "Personal project",
    description:
      "The first version of my portfolio: a fully responsive site showcasing my skills and completed projects.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    url: "https://geraldfranz.github.io/Portfolio/",
  },
  {
    name: "The Boru House",
    type: "Concept website",
    description:
      "A coffee shop website applying modern UI design principles and a mobile-friendly layout.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    url: "https://geraldfranz.github.io/The-Boru-House/",
  },
  {
    name: "Inphic G61 Landing Page",
    type: "Landing page",
    description:
      "A product page for a compact 61-key mechanical keyboard with blue switches and RGB lighting.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    url: "https://geraldfranz.github.io/inphic-g61-landing-page/",
  },
];
