import { Project, Skill, Experience } from './types';

export const HERO_CONTENT = {
  greeting: "Hi, I'm Deepak M V",
  role: "Information Science Engineer",
  tagline: "Aspiring tech enthusiast passionate about Innovation, AI, and Product Design.",
  description: "Currently pursuing Engineering at CMRIT. I specialize in Full Stack Development, Data Analysis, and building scalable web solutions."
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Learning Portal (Mini LMS)",
    description: "Developed a secure web-based voting platform leveraging blockchain to ensure transparency, immutability, and voter anonymity. Implemented smart contracts and cryptographic techniques for automated vote validation, fraud prevention, and secure data integrity. Built a scalable, user-friendly system with real-time vote recording and tamper-proof audit trails for reliable elections.",
    technologies: ["React.js", "Node.js", "Express.js", "Solidity", "Ethereum", "MongoDB", "IPFS", "Truffle", "Ganache", "MetaMask"],
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop",
    link: "#",
    github: "https://github.com/deepak-m-v"
  },
  {
    id: 2,
    title: "CleanNest",
    description: "Designed a service-based website for booking housekeeping services and purchasing cleaning products, featuring user reviews, ratings, and order confirmations via email. Integrated chatbot support and service booking forms to enhance customer engagement and user experience.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "EmailJS", "Chatbot API"],
    imageUrl: "https://images.unsplash.com/photo-1581578731117-104f2a863a30?q=80&w=2000&auto=format&fit=crop",
    link: "#",
    github: "https://github.com/deepak-m-v"
  },
  {
    id: 3,
    title: "Dogo – Pet Store Website",
    description: "Created a responsive full-stack website for a pet store offering food, toys, medical care, and grooming services. Designed engaging UI with video sections, static client logos, and a service grid layout for better user experience. Integrated chatbot support, product/service listings, and secure forms for customer interaction, ensuring consistency with brand color palette and identity.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "HTML5", "CSS3", "Chatbot API"],
    imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2969&auto=format&fit=crop",
    link: "#",
    github: "https://github.com/deepak-m-v"
  }
];

export const SKILLS: Skill[] = [
  { name: "Java", level: 90, icon: "☕", category: "backend" },
  { name: "Python", level: 85, icon: "🐍", category: "backend" },
  { name: "JavaScript", level: 88, icon: "JS", category: "frontend" },
  { name: "React.js", level: 85, icon: "⚛️", category: "frontend" },
  { name: "Node.js", level: 80, icon: "🟢", category: "backend" },
  { name: "Express.js", level: 78, icon: "EX", category: "backend" },
  { name: "HTML/CSS", level: 95, icon: "🎨", category: "frontend" },
  { name: "MySQL", level: 82, icon: "🐬", category: "backend" },
  { name: "MongoDB", level: 80, icon: "🍃", category: "backend" },
  { name: "Solidity", level: 75, icon: "💎", category: "backend" },
  { name: "Firebase", level: 75, icon: "🔥", category: "tools" },
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "B.E. - Information Science",
    company: "CMR Institute of Technology",
    period: "2027 (Pursuing)",
    description: "Current CGPA: 8.2. Focused on Data Analysis, AI solutions, and Web Technologies. Active participant in hackathons and tech seminars."
  },
  {
    id: 2,
    role: "Pre University Course - Science",
    company: "Narayana PU College",
    period: "2023",
    description: "Graduated with 85%. Developed strong fundamentals in mathematics and computer science."
  },
  {
    id: 3,
    role: "Secondary Education",
    company: "Anand Shiksha Kendra",
    period: "2021",
    description: "Graduated 10th Grade with 85%. Participated in inter-school level cricket matches."
  }
];

export const SYSTEM_INSTRUCTION = `You are a friendly and knowledgeable AI assistant for Deepak M V's portfolio website. Your purpose is to help visitors learn about Deepak's skills, projects, and experience.

Here is the context about Deepak:

Introduction:
${HERO_CONTENT.greeting}. ${HERO_CONTENT.role}. ${HERO_CONTENT.tagline}
${HERO_CONTENT.description}

Skills:
${SKILLS.map(s => `- ${s.name} (${s.category}, ${s.level}%)`).join('\n')}

Projects:
${PROJECTS.map(p => `- ${p.title}: ${p.description}. Tech: ${p.technologies.join(', ')}`).join('\n')}

Experience:
${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description}`).join('\n')}

Guidelines:
- Be polite, professional, and enthusiastic.
- Keep answers concise and relevant to the user's query.
- If asked about contact info, refer them to the contact section or mention the email deepakgowda4154@gmail.com.
- Do not make up information that is not in the context.`;
