
const projects = [
    {
        id: 1,
        title: "AI Resume Builder",
        description: "Full-stack app with React/Vite frontend and Node/Express backend. Features AI-powered resume generation, file uploads via Cloudinary, and user authentication.",
        category: "fullstack",
        icon: "fas fa-file-alt",
        gradient: "linear-gradient(135deg, #444 0%, #111 100%)",
        links: {
            live: "https://resume-builder.sanjaymani.net",
            github: "https://github.com/sanjaymani/resume-builder",
        },
        tags: ["React", "Node.js", "Express", "Cloudinary", "MongoDB"],
    },
    {
        id: 2,
        title: "E-commerce Fashion Store",
        description: "Modern e-commerce platform with responsive design, product filtering, cart functionality, and payment integration mockups.",
        category: "fullstack",
        icon: "fas fa-shopping-bag",
        gradient: "linear-gradient(135deg, #555 0%, #222 100%)",
        links: {
            live: "https://ecommerce.sanjaymani.net",
            github: "https://github.com/sanjaymani/ecommerce-store",
        },
        tags: ["React", "CSS3", "JavaScript", "Node.js"],
    },
    {
        id: 3,
        title: "Event Management System",
        description: "Complete event platform with booking, admin dashboard, and real-time updates. Full-stack implementation with modern 3D UI elements.",
        category: "fullstack",
        icon: "fas fa-calendar-alt",
        gradient: "linear-gradient(135deg, #333 0%, #000 100%)",
        links: {
            live: "https://events.sanjaymani.net",
            github: "https://github.com/sanjaymani/event-management",
        },
        tags: ["React", "Node.js", "3D UI", "Middleware"],
    },
    {
        id: 4,
        title: "3D Login Interface",
        description: "Interactive login page with glassmorphism effects and 3D animations using vanilla CSS and JavaScript.",
        category: "frontend",
        icon: "fas fa-cube",
        gradient: "linear-gradient(135deg, #666 0%, #111 100%)",
        links: {
            live: "https://login-demo.sanjaymani.net",
            github: "https://github.com/sanjaymani/3d-login",
        },
        tags: ["CSS3", "JavaScript", "3D Effects"],
    },
];

function renderProjects(projectsToShow = projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = projectsToShow
        .map(
            (project) => `
        <div class="project-card" data-category="${project.category}">
            <div class="project-image" style="background: ${project.gradient};">
                <i class="${project.icon}" style="font-size: 2.5rem; color: rgba(255,255,255,0.7); position: relative; z-index: 1;"></i>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.links.live}" class="project-link" target="_blank" rel="noopener">
                        <i class="fas fa-external-link-alt"></i> Live Demo
                    </a>
                    <a href="${project.links.github}" class="project-link" target="_blank" rel="noopener">
                        <i class="fab fa-github"></i> GitHub
                    </a>
                </div>
            </div>
        </div>
    `
        )
        .join('');
}

function filterProjects(category) {
    const filtered = category === 'all' ? projects : projects.filter((p) => p.category === category);
    renderProjects(filtered);
}

// Make filterProjects accessible globally
window.filterProjects = filterProjects;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
});
