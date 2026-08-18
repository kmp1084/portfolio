import type { Project } from './models';

export const projects: Project[] = [
    {
        slug: "task-manager",
        name: "Task Manager",
        year: 2026,
        summary: "A full-stack task management app with user authentication, task CRUD, and a responsive UI.",
        bullets: [
            "Built and shipped solo through the full lifecycle: an Angular 22 SPA (signals, Material 3) on a Spring Boot 4 / Java 21 REST API with JWT auth (Spring Security 7, BCrypt) and owner-scoped queries; PostgreSQL 17 with Flyway migrations.",
            "Designed dual persistence behind a single store interface — guest data in localStorage, authenticated data via the API, with one-time migration on first sign-in.",
            "Containerized the API to Google Cloud Run with the frontend on Netlify, and wired GitHub Actions CI to run 79 tests and deploy via Workload Identity Federation with no stored keys",
        ],
        tech: [
            "Angular 22", "TypeScript", "Spring Boot 4", "Java 21",
            "Spring Security / JWT", "PostgreSQL", "Flyway",
            "Docker", "Cloud Run", "GitHub Actions"
        ],
        links: [
            { label: "Live Demo", href: "https://pawan-todos.netlify.app" },
            { label: "GitHub Repo", href: "https://github.com/kmp1084/todo-app" }
        ],
        thumbnail: "task-manager-thumbnail.png",
        featured: true
    },
]