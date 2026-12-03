export type Category = "security" | "ai" | "web"

export interface Project {
    slug: string;
    title: string;
    summary: string;
    category: Category;
    tags: string[];
    year: number;
    featured: boolean;
    link?: string;
}

export const projects: Project[] = [
    {
        slug: "network-scanner",
        title: "Custom Network Scanner",
        summary: "a tool that scans a network or authorized host and identifies reachable devices and open TCP ports.",
        category: "security",
        tags: ["Python", "Nmap", "Burp"],
        year: 2026,
        featured: true,
        link: "https://github.com/Datonix-art/Network-Scanner"
    },
    {
        slug: "georgian-chatbot",
        title: "Georgian AI chatbot",
        summary: "Chat assistant that answers questions from georgian language",
        category: "ai",
        tags: ["LLMs", "Python", "MySQL"],
        year: 2025,
        featured: true,
        link: "https://github.com/datonix-art/Georgian-Chatbot",
    },
    {
        slug: "e-commerce-web-app",
        title: "E commerce full stack web application",
        summary: "Auth, payments, and analytics in one Next.js app.",
        category: "web",
        tags: ["Flask", "Python"],
        year: 2024,
        featured: false,
        link: "https://github.com/Datonix-art/E-Commerce-Web-App"
    },
]

export function getProjectByCategory(category: Category): Project[] {
    return projects.filter((project) => project.category === category);
}

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug);
}