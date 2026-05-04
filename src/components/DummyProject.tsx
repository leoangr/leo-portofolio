'use client'

import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal"
import ProjectModal, { ProjectData } from "./ProjectModal";
import { useState } from "react";

const projects: ProjectData[] = [
    {
        title: "BaliRide",
        description: "A vehicle rental website in Bali",
        longDescription: "A vehicle rental website in Bali. Built with WordPress and easily customizable through admin controls",
        tags: ["WordPress", "PHP Native", "Rental Website"],
        techStack: ["WordPress", "PHP Native", "CSS"],
        features: ["Recommendation Vehicle Section", "All Vehicles Section with Filter Functions (Category Buttons and Search Input)", "Vehicle Detail Page for More Information About the Vehicle", "Booking via WhatsApp for Easy Connection to Customer Service"],
        image: "/project/bali-ride-poster.png",
        url: "https://balirent.infinityfreeapp.com/",
        githubUrl: "https://github.com/leoangr/bali-rent-theme-leo"
    },
    {
        title: "QR Code Generator Web App",
        description: "A web-based QR code generator that creates lifetime QR codes with instant download and sharing options",
        longDescription: "QR Code Generator is a public web application that allows users to generate QR codes for URLs and text quickly and efficiently. Built as an online tool, the platform enables users to create lifetime QR codes that remain accessible without expiration. Users can download QR codes in PNG format or instantly share them without downloading. The application is designed with a modern, user-friendly interface and optimized for performance",
        tags: ["QR Code", "UI"],
        techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Express.js"],
        features: ["QR code generation for URL and text content", "Lifetime QR codes with persistent storage", "Download QR codes in PNG format", "Instant sharing without downloading"],
        image: "/project/qr-code-generator.webp",
        url: "https://qrzee.vercel.app/",
        githubUrl: "https://github.com/leoangr/qrzee"
    },
    {
        title: "Auth System Starter",
        description: "Full-stack authentication system using Next.js frontend and Express.js with MySQL backend.",
        longDescription: "A full-stack authentication system built with Next.js 15 on the frontend and Express.js with MySQL on the backend. This project demonstrates secure user authentication, clean architecture, and scalable project structure with separated frontend and backend. It is designed as a solid foundation for modern web applications requiring authentication.",
        tags: ["Auth", "Security"],
        techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Express.js", "MySQL"],
        features: ["User registration and login system", "Secure authentication with cookie-based sessions"],
        image: "/project/auth-express-mysql.webp",
        githubUrl: "https://github.com/leoangr/express-mysql-auth"
    },
    {
        title: "Anime Web App",
        description: "A web application for searching anime and viewing detailed information using data from the Jikan API",
        longDescription: "Anime Search & Discovery Web App is a web-based application that allows users to search for anime and explore detailed information such as synopsis, ratings, reviews, genres, total views, and trailers. The app fetches real-time data from the Jikan API (MyAnimeList) and presents it through a clean and modern interface. Designed for anime fans and general users, the application includes features like top anime listings and pagination for smooth browsing, making it an ideal project for portfolio demonstration",
        tags: ["Anime", "Jikan API"],
        techStack: ["Vite", "TypeScript", "Tailwind CSS", "Jikan API"],
        features: ["Anime search functionality", "Detailed anime pages with synopsis, ratings, reviews, genres, views, and trailers", "Real-time data fetching from Jikan API"],
        image: "/project/anime-web-app.webp",
        url: "https://anime-rouge-two.vercel.app/",
        githubUrl: "https://github.com/leoangr/anime-web-app"
    },
];

const DummyProject = () => {

    const [active, setActive] = useState<ProjectData | null>(null);

    return (
        <section className="py-24 sm:py-32">
            <div className="box-container section-padding">
                <ScrollReveal>
                    <span className="text-subtag">Showcase</span>
                    <h2 className="text-info-subtag">
                        Skill demonstrations
                    </h2>
                </ScrollReveal>

                <div className="mt-12 grid-auto-style gap-5 items-stretch">
                    {projects.map((p, i) => (
                        <ScrollReveal key={p.title} delay={i * 0.07}>
                            <div className="h-full card-shadow card-project-client rounded-xl overflow-hidden">
                                <div className="overflow-hidden mb-5">
                                    {p.image
                                        ? <img src={p.image} alt={p.title} className="w-full h-[185px] object-cover" />
                                        : <div className="w-full h-full bg-image-project mb-5">
                                            <span>{p.title[0]}</span>
                                        </div>
                                    }
                                </div>
                                <h3 className="!text-sm title-card-project px-4">{p.title}</h3>
                                <p className="!text-xs desc-card-project text-elipsis-2 px-4">{p.description}</p>
                                <button
                                    onClick={() => setActive(p)}
                                    className="view-button-project m-4"
                                >
                                    Details <ArrowRight size={12} />
                                </button>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
            <ProjectModal project={active} onClose={() => setActive(null)} />
        </section>
    )
}

export default DummyProject