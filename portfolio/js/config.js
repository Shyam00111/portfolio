/*
 * PORTFOLIO CONFIGURATION FILE
 * Edit this file to quickly customize your portfolio
 */

// User Configuration
const portfolio = {
    // Personal Information
    personal: {
        name: "Shivam",
        title: "Full Stack Developer | Web Designer | Tech Enthusiast",
        tagline: "Crafting beautiful and functional web experiences",
        email: "your.email@example.com",
        phone: "+91 98765-43210",
        location: "Your City, Country",
        profileImage: "assets/images/profile.jpg",
        aboutImage: "assets/images/about.jpg",
    },

    // About Section
    about: {
        intro: "I'm a passionate web developer with expertise in modern web technologies. I love creating responsive, user-friendly websites that solve real problems.",
        description: "With a strong foundation in HTML, CSS, JavaScript, and experience with frameworks like Bootstrap and Tailwind CSS, I deliver high-quality digital solutions. My journey in web development has equipped me with problem-solving skills and a keen eye for design.",
        stats: [
            { label: "Projects Completed", value: "50+" },
            { label: "Happy Clients", value: "30+" },
        ]
    },

    // Skills Section
    skills: {
        frontend: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Bootstrap",
            "Tailwind CSS",
            "React",
            "Vue.js"
        ],
        backend: [
            "Node.js",
            "Python",
            "MySQL",
            "MongoDB",
            "REST APIs",
            "PHP",
            "Express.js"
        ],
        tools: [
            "Git & GitHub",
            "VS Code",
            "Figma",
            "Docker",
            "Responsive Design",
            "AWS",
            "Firebase"
        ]
    },

    // Projects Section
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A fully responsive e-commerce website built with HTML, CSS, and JavaScript",
            technologies: ["HTML5", "CSS3", "JavaScript"],
            color: "#667eea",
            link: "#"
        },
        {
            title: "Task Management App",
            description: "Interactive task manager with local storage and beautiful UI design",
            technologies: ["Bootstrap", "JavaScript", "LocalStorage"],
            color: "#f5576c",
            link: "#"
        },
        {
            title: "Weather Dashboard",
            description: "Real-time weather app using API integration with Tailwind CSS styling",
            technologies: ["Tailwind CSS", "API", "JavaScript"],
            color: "#00f2fe",
            link: "#"
        },
        {
            title: "Blog Platform",
            description: "Modern blogging platform with user authentication and comments",
            technologies: ["React", "Node.js", "MongoDB"],
            color: "#667eea",
            link: "#"
        },
        {
            title: "Social Media Dashboard",
            description: "Dashboard to manage and monitor social media metrics",
            technologies: ["React", "Chart.js", "API"],
            color: "#764ba2",
            link: "#"
        },
        {
            title: "Portfolio Generator",
            description: "Tool to generate professional portfolios from templates",
            technologies: ["React", "Tailwind CSS", "Firebase"],
            color: "#28a745",
            link: "#"
        }
    ],

    // Certificates Section
    certificates: [
        {
            title: "Full Stack Web Development",
            platform: "Udemy",
            date: "December 2024",
            icon: "fas fa-certificate",
            color: "primary"
        },
        {
            title: "Responsive Web Design",
            platform: "FreeCodeCamp",
            date: "November 2024",
            icon: "fas fa-certificate",
            color: "success"
        },
        {
            title: "JavaScript Mastery",
            platform: "Codecademy",
            date: "October 2024",
            icon: "fas fa-certificate",
            color: "info"
        },
        {
            title: "UI/UX Design Fundamentals",
            platform: "Coursera",
            date: "September 2024",
            icon: "fas fa-certificate",
            color: "warning"
        },
        {
            title: "React Developer Certificate",
            platform: "Scrimba",
            date: "August 2024",
            icon: "fas fa-certificate",
            color: "danger"
        },
        {
            title: "Cloud Computing Basics",
            platform: "AWS Academy",
            date: "July 2024",
            icon: "fas fa-certificate",
            color: "primary"
        }
    ],

    // Achievements Section
    achievements: [
        {
            title: "Best Developer",
            description: "2024 Tech Excellence Award",
            icon: "fas fa-trophy"
        },
        {
            title: "5-Star Rating",
            description: "From 30+ Satisfied Clients",
            icon: "fas fa-star"
        },
        {
            title: "50+ Projects",
            description: "Successfully Delivered",
            icon: "fas fa-rocket"
        },
        {
            title: "Open Source",
            description: "Active Contributor",
            icon: "fas fa-code"
        }
    ],

    // Social Links
    social: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourusername",
        twitter: "https://twitter.com/yourusername",
        instagram: "https://instagram.com/yourusername",
        portfolio: "https://yourportfolio.com",
        email: "mailto:your.email@example.com"
    },

    // Color Theme
    theme: {
        primary: "#667eea",
        secondary: "#764ba2",
        accent: "#f5576c",
        success: "#28a745",
        warning: "#ffc107",
        danger: "#dc3545",
        info: "#17a2b8",
        light: "#f8f9fa",
        dark: "#212529"
    },

    // Animations
    animations: {
        enabled: true,
        duration: "0.3s",
        easing: "ease"
    },

    // Features
    features: {
        scrollAnimations: true,
        formValidation: true,
        darkMode: false,
        parallax: false,
        glassEffect: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolio;
}

// Or use as global
window.portfolio = portfolio;
// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolio;
}

// Or use as global
window.portfolio = portfolio;


/* =========================================
   CERTIFICATE DOWNLOAD FUNCTION
========================================= */

function downloadCertificate(filePath, fileName) {
    const link = document.createElement("a");
    link.href = filePath;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
