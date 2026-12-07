
export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  year: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  status?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Sistem Cerdas",
    category: "Company Profile Website",
    description:
      "A company profile website designed to communicate the company's identity, services, and digital presence through a clear and accessible interface.",
    year: "2025",
    image: "/images/sistem_cerdas.png",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://sistemcerdas.id/",
    featured: true,
  },
  {
    number: "02",
    title: "Al-Fajr Travelindo",
    category: "Travel & Tourism Website",
    description:
      "A responsive travel website for Umrah and Hajj services, built to present travel packages and essential information through an intuitive browsing experience.",
    year: "2025",
    image: "/images/alfajr.png",
    technologies: ["React.js", "Vite", "Tailwind CSS", "TypeScript", "REST API"],
    liveUrl: "https://alfajrtour.com/",
    featured: true,
  },
  
  {
    number: "03",
    title: "KBMDSI FILKOM UB",
    category: "Organization Profile Website",
    description:
      "Developed a company profile website to represent KBMDSI Universitas Brawijaya's identity, vision, and mission in science and technology. Focused on creating a responsive and user-friendly digital experience, contributing to a 25% reduction in bounce rate and a 30% increase in user interaction.",
    year: "2024",
    image: "/images/kbmdsi.png",
    technologies: ["React.js", "Vite", "Tailwind CSS", "Laravel", "REST API"],
    liveUrl: "https://kbmdsi.ub.ac.id/",
    featured: true,
  },
];
