import { Project, SkillCategory, Education, Experience } from './types';

export const projectsData: Project[] = [
  {
    id: 1,
    title: "ATS Resume Score Checker",
    description: "A web application logic demo that analyzes resumes against job descriptions. It helps job seekers optimize their profiles by calculating compatibility scores and suggesting keywords.",
    technologies: ["JavaScript", "HTML5", "CSS3", "Regex"],
    image: "https://picsum.photos/600/400?random=1",
    githubLink: "#"
  },
  {
    id: 2,
    title: "Student Management System",
    description: "An academic project designed to manage student records efficiently. Implements Object-Oriented Programming concepts to handle attendance and grading logic.",
    technologies: ["Core Java", "MySQL", "OOP Concepts"],
    image: "https://picsum.photos/600/400?random=2",
    githubLink: "#"
  },
  {
    id: 3,
    title: "Personal Portfolio Website",
    description: "A responsive portfolio website focusing on layout, usability, and accessibility. Demonstrates mastery of frontend technologies and design principles.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React"],
    image: "https://picsum.photos/600/400?random=3",
    githubLink: "#"
  }
];

export const skillsData: SkillCategory[] = [
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "Responsive Design"]
  },
  {
    category: "Backend",
    items: ["Core Java", "OOP Principles"]
  },
  {
    category: "Database",
    items: ["MySQL (Basic)"]
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "MS Office"]
  }
];

export const educationData: Education[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KLE Society’s Degree College",
    year: "Graduated",
    description: "Focused on Web Development, Software Engineering, and Data Structures."
  },
  {
    degree: "Pre-University (12th)",
    institution: "Carmel Pre-University College",
    year: "Completed",
    description: "Specialized in Computer Science."
  },
  {
    degree: "Secondary School (10th)",
    institution: "New Indian Public School",
    year: "Completed",
    description: "Foundation in Science and Mathematics."
  }
];

export const experienceData: Experience[] = [
  {
    role: "Fresher / Web Developer",
    company: "Academic & Self-Learning",
    duration: "Present",
    description: "Built responsive web pages using HTML and CSS focusing on layout and usability. Developed Java programs implementing object-oriented programming concepts. Actively learning modern full-stack frameworks."
  }
];
