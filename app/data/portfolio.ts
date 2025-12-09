export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    longDescription?: string;
    imageUrl: string;
    technologies: string[];
    link: string;
    github: string;
    keyFeatures?: string[];
}

export interface Experience {
    id: string;
    role: string;
    company: string;
    period: string;
    description: string;
}

export interface Education {
    id: string;
    degree: string;
    institution: string;
    year: string;
    grade?: string;
}

export interface Skill {
    name: string;
    icon: React.ReactNode;
    level: number;
}

export interface ServiceItem {
    id: string;
    title: string;
    description: string;
}

export const portfolioData = {
    hero: {
        name: "JAYAPRAKASH R",
        title: "Software Engineer",
        tagline: "Building scalable applications with modern technologies.",
        stats: [
            { label: "Experience", value: "2+" },
            { label: "Projects", value: "7+" },
            { label: "Location", value: "Bengaluru, India" }
        ]
    },
    resume: {
        experience: [
            {
                id: "exp1",
                role: "Software Engineer",
                company: "Global Knowledge Technologies",
                period: "Sep 2024 - Nov 2025",
                description: "Full Stack Development with MERN & Next.js"
            },
            {
                id: "exp2",
                role: "Junior Web Developer Intern",
                company: "Praxio IT Consulting Services Pvt Ltd",
                period: "Aug 2023 - Feb 2024",
                description: "Frontend Development with React"
            }
        ],
        education: [
            {
                id: "edu1",
                degree: "B.Tech Information Technology",
                institution: "Dr.N.G.P. Institute of Technology",
                year: "2020 - 2024",
                grade: "CGPA 7.78"
            }
        ]
    },
    projects: [
        {
            id: "1",
            title: "GKCloud – Website Enhancements",
            category: "Full Stack",
            description: "Optimized landing pages and admin dashboards for better user engagement and performance.",
            imageUrl: "/project_dashboard.png",
            technologies: ["Next js", "TypeScript", "Tailwind CSS"],
            link: "https://gkcloud.in",
            github: "#",
            keyFeatures: ["Performance Optimization", "Admin Dashboard", "Responsive Design"]
        },
        {
            id: "2",
            title: "Meta Cognitive – EdTech Platform",
            category: "EdTech",
            description: "Modern EdTech platform with reusable UI components and smooth animations.",
            imageUrl: "/project_dashboard.png",
            technologies: ["React js", "Framer Motion", "Tailwind CSS"],
            link: "#",
            github: "#",
            keyFeatures: ["Interactive UI", "Course Management", "Student Analytics"]
        },
        {
            id: "3",
            title: "AI Marketing Agent",
            category: "AI",
            description: "Automation platform for B2B lead generation using AI agents.",
            imageUrl: "/project_dashboard.png",
            technologies: ["Node.js", "AI", "Automation"],
            link: "#",
            github: "#",
            keyFeatures: ["Lead Generation", "AI Chatbots", "Automated Workflows"]
        },
        {
            id: "4",
            title: "STU – AI Educational Assistant",
            category: "AI",
            description: "AI-driven chatbots using NLP models to assist students.",
            imageUrl: "/project_dashboard.png",
            technologies: ["AI"],
            link: "#",
            github: "#",
            keyFeatures: ["Natural Language Processing", "Student Support", "Real-time Answers"]
        },
        {
            id: "5",
            title: "Flashcards Application",
            category: "EdTech",
            description: "AI-Based Spaced Repetition System for efficient learning.",
            imageUrl: "/project_dashboard.png",
            technologies: ["AI", "React js"],
            link: "#",
            github: "#",
            keyFeatures: ["Spaced Repetition", "AI Generation", "Progress Tracking"]
        },
        {
            id: "6",
            title: "PHC – AI Healthcare App",
            category: "Healthcare",
            description: "Smart appointment suggestions and predictive reminders for patients.",
            imageUrl: "/project_healthcare.png",
            technologies: ["AI", "Web App"],
            link: "#",
            github: "#",
            keyFeatures: ["Appointment Scheduling", "Predictive Alerts", "Patient Records"]
        }
    ],
    skills: [
        { name: "React", percentage: 90 },
        { name: "Next.js", percentage: 85 },
        { name: "TypeScript", percentage: 85 },
        { name: "Node.js", percentage: 80 },
        { name: "Tailwind CSS", percentage: 95 },
        { name: "MongoDB", percentage: 75 }
    ],
    contact: {
        email: "jayaprakash.r024@gmail.com",
        phone: "+91 98765 43210",
        address: "Bengaluru, India",
        linkedin: "https://www.linkedin.com/in/jayaprakash-r-218968310/",
        github: "https://github.com/19jayaprakash"
    },
    services: [
        {
            id: "1",
            title: "Web Development",
            description: "Building responsive and performant web applications using modern technologies like React, Next.js, and scaling them for growth."
        },
        {
            id: "2",
            title: "Mobile App Development",
            description: "Creating cross-platform mobile applications with seamless user experiences and native-like performance."
        },
        {
            id: "3",
            title: "UI/UX Design",
            description: "Designing intuitive and visually appealing user interfaces that enhance user engagement and satisfaction."
        },
        {
            id: "4",
            title: "Backend Development",
            description: "Developing robust and secure backend systems, APIs, and database architectures to power your applications."
        }
    ]
};
