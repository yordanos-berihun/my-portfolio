
import { Project, Experience, Skill } from './types';

export const BIO = {
  name: "Alex Sterling",
  title: "Senior Full Stack Engineer & Cloud Architect",
  tagline: "Crafting digital excellence through clean code and scalable architecture.",
  about: "I am a dedicated software engineer with 8+ years of experience in building high-performance web applications. I specialize in React ecosystem, distributed systems, and cloud-native solutions. My goal is to build technology that solves real-world problems with elegance and efficiency.",
  email: "alex.sterling@example.com",
  location: "San Francisco, CA",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Quantum Analytics Engine",
    description: "Real-time data visualization platform processing millions of events per second with sub-100ms latency.",
    tags: ["React", "TypeScript", "D3.js", "Redis"],
    image: "https://picsum.photos/800/600?random=1",
    link: "#"
  },
  {
    id: "2",
    title: "EcoStream SaaS",
    description: "Sustainability tracking platform for enterprise companies to monitor and reduce their carbon footprint.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    image: "https://picsum.photos/800/600?random=2",
    link: "#"
  },
  {
    id: "3",
    title: "Neural-Mesh CRM",
    description: "An AI-powered CRM that predicts customer churn and suggests optimal outreach strategies.",
    tags: ["Python", "TensorFlow", "FastAPI", "React"],
    image: "https://picsum.photos/800/600?random=3",
    link: "#"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Tech Giant Inc.",
    role: "Senior Software Engineer",
    period: "2021 - Present",
    description: [
      "Led the migration of a legacy monolithic architecture to microservices.",
      "Optimized frontend bundle sizes by 40% using code-splitting and modern build tools.",
      "Mentored a team of 12 junior and mid-level developers."
    ]
  },
  {
    company: "Innovate AI",
    role: "Lead Frontend Developer",
    period: "2018 - 2021",
    description: [
      "Designed and implemented a custom UI library used across 5 major products.",
      "Introduced automated E2E testing which reduced regression bugs by 65%.",
      "Collaborated with UX designers to improve accessibility scores from 72 to 98."
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 90 },
  { name: "Node.js / Express", category: "Backend", level: 85 },
  { name: "PostgreSQL", category: "Backend", level: 80 },
  { name: "AWS (S3, Lambda, EC2)", category: "Tools", level: 85 },
  { name: "Docker / Kubernetes", category: "Tools", level: 75 },
  { name: "System Design", category: "Soft Skills", level: 90 },
  { name: "Agile Leadership", category: "Soft Skills", level: 85 }
];
