// ============================================================
// portfolioData.js — Centralized configuration for Md Yusuf's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Bushra Taranum",
  firstName: "Bushra",
  brandName: "Bushra Taranum",
  title: "B.Tech CSE Student | Full Stack Developer",
  location: "Bengaluru, India",
  phone: "+91 9162575767",
  emails: {
    primary: "bushrataranum2@gmail.com",
  },
  summary:
    "B.Tech Computer Science Engineering student and Full Stack Developer focused on building responsive web applications and practical software solutions.",
  resumeUrl: "/resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/bushrataranum2-glitch",
  linkedin: "https://www.linkedin.com/in/bushra-taranum-66785b32a?utm_source=chatgpt.com",
  twitter: "https://x.com/TaranumBus96230",};

export const heroContent = {
  greeting: "HELLO, I'M",
  firstName: "Bushra",
  lastName: "Taranum",
  role: "COMPUTER SCIENCE ENGINEERING STUDENT",
  titleHighlight: "B.Tech CSE Student & Full Stack Developer",
  subtitle:
    "Passionate about building modern, user-focused web applications and leveraging technology to solve real-world problems.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:bushrataranum2@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Bushra Taranum,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-white text-xl font-black mx-1 tracking-wide uppercase">Bushra Taranum</span>, a Computer Science student and Full Stack Developer based in Bengaluru, India. I enjoy building clean, responsive, and user-friendly web applications that solve real-world problems. I have experience working with modern web technologies and am continuously improving my skills in frontend and backend development. I am passionate about learning new technologies, turning ideas into functional products, and growing as a software developer.`,
};

export const skillsContent = {
  badge: "What I Do",

  heading: "Building for the Web",

  description:
    "I focus on building responsive, user-friendly web applications while continuously strengthening my full-stack development skills.",

  cards: [
    {
      number: "01",
      title: "Frontend Development",
      text:
        "I build responsive and interactive interfaces using HTML, CSS, JavaScript, React.js, and modern UI practices.",
    },

    {
      number: "02",
      title: "Full Stack Development",
      text:
        "I work across the frontend and backend to build complete web applications using React, Node.js, Express.js, and databases.",
    },

    {
      number: "03",
      title: "Database Integration",
      text:
        "I work with Firebase, SQL, and MongoDB concepts to store, manage, and retrieve application data.",
    },

    {
      number: "04",
      title: "Problem Solving",
      text:
        "I enjoy breaking real-world problems into practical solutions and continuously improving my programming and DSA skills.",
    },
  ],

  endText: "Let's build something useful →",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 90 },
        { name: "C++", level: 85 },
        { name: "Python", level: 75 }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML", level: 85 },
        { name: "CSS", level: 80 },
        { name: "JavaScript", level: 80}
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 50 },
        { name: "FastAPI", level: 75 },
        { name: "REST APIs", level: 90 },
        {name:"Express.js", level: 50}
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 88 },
        { name: "MySQL", level: 60 },
        { name: "Firebase", level: 80 }
      ]
    },
    {
      title: "Tools & Automation",
      skills: [
        { name: "Git & GitHub", level: 70 },
        { name: "VS Code", level: 95 },
        { name: "MongoDB Compass", level: 85 },
        { name: "Antigravity", level: 70 },
        { name: "Codex", level: 65 }
      ]
    },
    {
      title: "Computer Science Concepts",
      skills: [
        { name: "Data Structures", level: 70 },
        { name: "Algorithms", level: 70 },
        { name: "DBMS", level: 86 },
        { name: "OOP", level: 75 },
        { name: "Software Engineering", level: 84 }
      ]
    }
  ]
};

export const internshipsList = [
  {
    organization: "Pinnacle Labs",
    role: "Web Development Intern",
    duration: "June 2026 - July 2026",
    skills: [
      "Web Development",
      "Frontend Development",
      "Responsive Design",
      "API Integration",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React","API Integration", "Git",],
  },
  {
    organization: "ScholarX Technology",
    role: "Full Stack Development Intern",
    duration: "May 2026 - June 2026",
    skills: [
      "Full Stack Development",
      "MERN Development",
      "CRUD Applications",
      "Responsive Web Development",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Git", "API Integration"],
  },
];

// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Guiding teams, managing tasks, and driving project completion with shared vision." },
  { name: "Public Speaking", icon: "🎤", desc: "Confident stage presence, anchoring summits, and delivering articulate technical ideas." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across fields, building racing carts, and engineering code in sync." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like FastAPI, Spring Boot, or automation tools like n8n." },
  { name: "Creativity", icon: "🎨", desc: "Blending cinematic aesthetics with software structure to build premium experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, event hosting, and developing robust software platforms." }
];

export const projects = [
  {
    id: "student-management",
    number: "01",
    badge: "Featured Project",
    title: "Student Management System",
    description:
      "A responsive web application for managing student records with add, update, delete, and search functionality. It includes Firebase Authentication and real-time database integration for secure and efficient record management.",
    techTags: ["HTML5", "CSS3", "JavaScript", "Firebase", "Git"],
    links: {
      github: "https://github.com/bushrataranum2-glitch",
      demo: "https://school-management-system-by-bushra.netlify.app/"
    },
    isFlagship: true,
  },
  {
    id: "task-management",
    number: "02",
    badge: "Full Stack",
    title: "Task Management System",
    description:
      "A task management application designed to organize tasks with an interactive and responsive interface.",
    techTags: ["HTML5", "CSS3", "JavaScript"],
    links: {
      github: "https://github.com/bushrataranum2-glitch",
      demo: "https://tasks4flow.netlify.app/",
    },
    isFlagship: false,
  },
  {
    id: "weather-dashboard",
    number: "03",
    badge: "API Project",
    title: "Weather Dashboard",
    description:
      "A responsive weather dashboard that uses the OpenWeather API to display real-time weather information through an interactive user interface.",
    techTags: ["HTML5", "CSS3", "JavaScript", "OpenWeather API"],
    links: {
      github: "https://github.com/bushrataranum2-glitch",
      demo: "https://weather-ki-duniya.netlify.app/",
    },
    isFlagship: false,
  },
  {
    id: "expense-tracker",
    number: "04",
    badge: null,
    title: "Expense Tracker",
    description:
      "A responsive expense tracking application for recording income and expenses with real-time balance calculation and transaction management.",
    techTags: ["HTML5", "CSS3", "JavaScript"],
    links: {
      github: "https://github.com/bushrataranum2-glitch",
      demo: "https://budget-flows.netlify.app/",
    },
    isFlagship: false,
  },
];
export const certificates = {
  featured: [
    {
      name: "Career Essentials in Software Development",
      issuer: "Microsoft & LinkedIn Learning",
      icon: "💻",
      image: "/certificates/SE.jpeg",
    },
    {
      name: "Relational to Document Model",
      issuer: "MongoDB",
      icon: "🍃",
      image: "/certificates/MONGODBR.jpeg",
    },
    {
      name: "MongoDB Node.js Developer Path",
      issuer: "MongoDB",
      icon: "🍃",
      image: "/certificates/Node.jpeg",
    },
    {
      name: "Fundamentals of Data Structures in C",
      issuer: "Simplilearn SkillUp",
      icon: "🧠",
      image: "/certificates/DSA.jpeg",
    },
    {
      name: "AWS Cloud Practitioner Essential",
      issuer: "AWS & Simplilearn SkillUp",
      icon: "☁️",
      image: "/certificates/AWS.jpeg",
    },
  ],
  viewAllUrl: "#certificates",
};
export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution: "CMR University",
  cgpa: "9+ CGPA",
  graduation: "2028",
  twelfth: "12th-Science – 93%",
  tenth: "10th SSLC – 93%",
};

export const footerContent = {
  taglines: [
    "B.Tech CSE Student",
    "Full Stack Developer",
    "Building Responsive Web Applications",
  ],
  credential: "B.Tech CSE · CMR University",
  copyright: `© ${new Date().getFullYear()} Bushra Taranum | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
