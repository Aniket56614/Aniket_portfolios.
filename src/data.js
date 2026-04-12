import { FileText, Github, Globe, Linkedin, Mail, Phone } from "lucide-react";

export const personalInfo = {
  name: "Aniket kumar",
  shortName: "Aniket.",
  role: "Full-Stack Developer",
  email: "aniket56614@gmail.com",
  phone: "+91-8709333065",
  linkedin: "https://linkedin.com/in/aniketkumar8709",
  github: "https://github.com/Aniket56614",
  website: "https://aniket-portfolios.vercel.app/",
  resume: "/Aniket-Kumar-Resume.pdf",
  location: "Samalkha, Panipat, Haryana",
  about:
    "Full-Stack Developer skilled in React.js, Node.js, Express.js, and MongoDB with hands-on experience delivering scalable, production-deployed web applications. Proficient in REST API development, real-time systems with WebRTC and Socket.IO, and JWT-based authentication.",
  socials: [
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/aniketkumar8709",
      icon: Linkedin,
    },
    {
      name: "GitHub",
      url: "https://github.com/Aniket56614",
      icon: Github,
    },
    {
      name: "Portfolio",
      url: "https://aniket-portfolios.vercel.app/",
      icon: Globe,
    },
    {
      name: "Resume",
      url: "/Aniket-Kumar-Resume.pdf",
      icon: FileText,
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
  languages: ["C", "C++", "JavaScript (ES6+)", "Python"],
  web: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "REST APIs", "MongoDB", "Mongoose"],
  tools: ["AWS", "Oracle Cloud", "Git", "Vercel", "Render", "Postman", "LeetCode"],
  softSkills: ["Problem-Solving", "Real-Time Systems", "Authentication Design", "Deployment"],
};

export const projects = [
  {
    title: "Jeevan - Donor Management Web App",
    period: "May 2025 - Jul 2025",
    category: "Role-Based Full-Stack Platform",
    year: "2025",
    description: "A production-deployed donor management platform for donors, recipients, hospitals, and admins.",
    points: [
      "Architected a full-stack workflow for four user roles using React.js, Node.js, Express.js, and MongoDB.",
      "Engineered JWT-based RBAC across all routes to secure four privilege levels and prevent unauthorized access.",
      "Optimized MongoDB and Mongoose schemas with indexing, improving query response time by about 40 percent.",
      "Delivered an admin dashboard with CRUD operations across multiple entities and deployed it on Vercel and Render.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Vercel", "Render"],
    link: "https://jivan-blood-donation01.vercel.app/",
    cta: "Live App",
  },
  {
    title: "Go - Food Website",
    period: "Feb 2024 - Apr 2024",
    category: "MERN Food Ordering App",
    year: "2024",
    description: "A MERN-based food ordering platform with authentication, responsive UI, and real-time order workflows.",
    points: [
      "Implemented user authentication with secure login and registration functionality using JWT and bcrypt.",
      "Integrated real-time order tracking, allowing customers to monitor their order status dynamically.",
      "Designed a mobile-responsive UI with React.js to ensure a seamless experience across different devices.",
      "Optimized MongoDB queries and indexing for faster and more efficient data retrieval, improving platform performance.",
      "Built a scalable backend with Node.js and Express.js for API handling, authentication, and data processing efficiently.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Vercel", "MERN"],
    link: "https://letsgofood.vercel.app/",
    cta: "Live App",
  },
  {
    title: "NexusOpenChat - Anonymous Real-Time Video Chat",
    period: "Jan 2025 - Feb 2025",
    category: "Real-Time Video Platform",
    year: "2025",
    description: "An anonymous video chat product built around WebRTC peer-to-peer streaming and Socket.IO matchmaking.",
    points: [
      "Launched a real-time video chat platform using WebRTC and Socket.IO with sub-second latency and no third-party video SDK.",
      "Designed an interest-based matching algorithm on Node.js and Express for concurrent user sessions.",
      "Automated bug reporting through the GitHub Octokit API and Nodemailer, routing in-app reports directly to GitHub Issues.",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "Socket.IO", "WebRTC", "Vercel", "Render"],
    link: "https://nexusopenchat.vercel.app/",
    cta: "Live App",
  },
];

export const certificates = [
  {
    name: "Programming in C++: A Hands-on Introduction",
    issuer: "Coursera",
    date: "Nov 2023",
    link: "https://coursera.org/share/5af104267e13d89e0fcccd429ca973e8",
  },
  {
    name: "C++ Object Basics: Functions, Recursion, and Objects",
    issuer: "Coursera",
    date: "Mar 2025",
    link: "https://coursera.org/share/9d9ad2695f55f72d9ef14a4b7f083504",
  },
  {
    name: "Certificate Of Summer Training & Internship (AIML)",
    issuer: "Skilly Me",
    date: "Aug 2025",
  },
  {
    name: "Oracle Certified Foundations Associate",
    issuer: "Oracle University",
    date: "Oct 2025",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=16A4C1320D9D11F380148272EE3DA871042B0A893817375249C3AD3F4D91A6AF",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified DevOps Professional",
    issuer: "Oracle University",
    date: "Oct 2025",
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=1E746164B3D95D20032A69773D84E79F400E839FC81A5288274151D28DE3CD60",
  },
];

export const education = [
  {
    institution: "Panipat institute of engineering & technology, Samalkha, Panipat, Haryana",
    degree: "B. Tech in Computer Science and Engineering",
    period: "Aug 2022 - Jul 2026",
    details: "CGPA: 6.4",
  },
  {
    institution: "ABR Foundation School, Sasaram, Bihar",
    degree: "Intermediate",
    period: "Mar 2022",
    details: "62%",
  },
  {
    institution: "ABR Foundation School, Sasaram, Bihar",
    degree: "Matriculation",
    period: "Mar 2020",
    details: "60%",
  },
];

export const resumeHighlights = [
  {
    id: "01",
    title: "Full-Stack Development",
    description: "Building production-deployed web apps with React.js, Node.js, Express.js, MongoDB, and modern deployment platforms.",
  },
  {
    id: "02",
    title: "Real-Time Systems",
    description: "Working with WebRTC, Socket.IO, REST APIs, and JWT-based access control for interactive products.",
  },
  {
    id: "03",
    title: "Deployment & Tooling",
    description: "Shipping projects with Vercel, Render, Postman, Git, Oracle Cloud, and AWS in practical workflows.",
  },
  {
    id: "04",
    title: "Problem Solving",
    description: "Strengthening engineering fundamentals through C++, project implementation, and hands-on debugging.",
  },
];

export const achievements = [
  {
    title: "Portfolio Website",
    date: "Active",
    description: "Showcasing project work, resume highlights, and contact information in one place.",
    link: "https://aniket-portfolios.vercel.app/",
  },
  {
    title: "Jeevan Donor Management Web App",
    date: "2025",
    description: "Built a multi-role donor management platform with admin workflows, JWT-based RBAC, and production deployment.",
    link: "https://jivan-blood-donation01.vercel.app/",
  },
  {
    title: "NexusOpenChat",
    date: "2025",
    description: "Built an anonymous real-time video chat app with WebRTC, Socket.IO, and automated bug reporting.",
    link: "https://nexusopenchat.vercel.app/",
  },
];
