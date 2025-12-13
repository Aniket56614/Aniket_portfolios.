import { Github, Linkedin, Mail, Phone } from "lucide-react";

export const personalInfo = {
  name: "Aniket Kumar",
  shortName: "Aniket.",
  role: "Full-Stack Developer & CSE Student",
  email: "aniket56614@gmail.com",
  phone: "+91-8709333065",
  linkedin: "https://linkedin.com/in/aniketkumar8709",
  github: "https://github.com/aniket56614",
  location: "India",
  about:
    "Computer Science and Engineering student with hands-on experience building full-stack web applications using React.js, Node.js, Express.js, MongoDB, Next.js, and TypeScript. I enjoy solving real-world problems through clean interfaces, scalable backend systems, and practical product thinking.",
  socials: [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/aniketkumar8709",
      icon: Linkedin,
    },
    {
      name: "GitHub",
      url: "https://github.com/aniket56614",
      icon: Github,
    },
    {
      name: "Email",
      url: "mailto:aniket56614@gmail.com",
      icon: Mail,
    },
    {
      name: "Phone",
      url: "tel:+918709333065",
      icon: Phone,
    },
  ],
};

export const skills = {
  languages: ["C", "C++", "Python", "JavaScript", "Java"],
  web: ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
  tools: ["Linux", "MongoDB", "MySQL", "AWS", "Azure", "VS Code", "LeetCode"],
  softSkills: ["Problem-Solving", "Team Collaboration", "Project Management", "Adaptability"],
};

export const projects = [
  {
    title: "Go Food Website",
    period: "Feb'24 - Apr'24",
    category: "Full Stack Web App",
    year: "2024",
    description: "A MERN-based food ordering platform with authentication, responsive UI, and scalable backend workflows.",
    points: [
      "Implemented user authentication with secure login and registration using JWT and bcrypt.",
      "Integrated real-time order tracking, allowing customers to monitor their order status dynamically.",
      "Designed a mobile-responsive UI with React.js to ensure a seamless experience across different devices.",
      "Optimized MongoDB queries and indexing for faster and more efficient data retrieval, improving platform performance.",
      "Built a scalable backend with Node.js and Express.js for API handling, authentication, and data processing.",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "bcrypt"],
  },
  {
    title: "Jeevan Donor Management App",
    period: "Jul'25 - Aug'25",
    category: "Healthcare Platform",
    year: "2025",
    description: "A blood donation management platform with role-based dashboards, scheduling, and search workflows.",
    points: [
      "Developed a blood donation web app using Next.js, React.js, Node.js, and TypeScript.",
      "Built dedicated dashboards for donors, recipients, hospitals, and administrators to streamline the user experience.",
      "Integrated real-time data for blood banks, donation camps, and appointments through REST APIs.",
      "Implemented advanced search and filtering for donors, recipients, and camps.",
      "Enabled appointment scheduling, reminders, donation history tracking, and eligibility recommendations.",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "REST API",
    ],
    link: "https://jivan-blood-donation01.vercel.app/education",
  },
];

export const certificates = [
  {
    name: "Programming in C++: A Hands-on Introduction",
    issuer: "Coursera",
    date: "Feb'24",
  },
  {
    name: "Mastering Data Structures & Algorithms using C++",
    issuer: "Udemy",
    date: "Nov'23",
  },
  {
    name: "Oracle Certified Foundations Associate",
    issuer: "Oracle University",
    date: "Oct'25",
  },
  {
    name: "Certificate of Summer Training & Internship (AIML)",
    issuer: "Skilly Me",
    date: "Aug'25",
  },
];

export const education = [
  {
    institution: "Panipat Institute of Engineering and Technology, Haryana, India",
    degree: "B. Tech in Computer Science and Engineering",
    period: "Aug'22 - Present",
    details: "CGPA: 6.0",
  },
  {
    institution: "Sri Suraj Harijan High School, Sasaram, India",
    degree: "Intermediate",
    period: "Apr'21 - Mar'22",
  },
  {
    institution: "ABR Foundation School, Sasaram, India",
    degree: "Matriculation",
    period: "Apr'19 - Mar'20",
  },
];

export const resumeHighlights = [
  {
    id: "01",
    title: "Full-Stack Development",
    description: "Building practical products with React.js, Next.js, Node.js, Express.js, MongoDB, and TypeScript.",
  },
  {
    id: "02",
    title: "Cloud & Tools",
    description: "Working across Linux, AWS, Azure, MySQL, MongoDB, and modern developer tooling.",
  },
  {
    id: "03",
    title: "Problem Solving",
    description: "Strengthening DSA fundamentals through C++, platform practice, and project implementation.",
  },
  {
    id: "04",
    title: "Team Collaboration",
    description: "Contributing with clear communication, ownership, and a focus on useful real-world solutions.",
  },
];

export const achievements = [
  {
    title: "GitHub Portfolio",
    date: "Active",
    description: "Sharing code and project work publicly on GitHub.",
    link: "https://github.com/aniket56614",
  },
  {
    title: "Jeevan Donor Management App",
    date: "2025",
    description: "Built a multi-role blood donation platform with dashboards, appointment workflows, and real-time data integration.",
    link: "https://jivan-blood-donation01.vercel.app/education",
  },
];
