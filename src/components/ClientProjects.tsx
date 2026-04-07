'use client'

import { useState } from "react";
import ScrollReveal from "./ScrollReveal"
import ProjectModal, { ProjectData } from "./ProjectModal";
import { ArrowRight } from "lucide-react";

const projects: ProjectData[] = [
    {
        title: "Lebipay – Digital Top Up Platform",
        description: "A real-time digital top-up platform for prepaid services with fast, secure, and affordable transactions",
        longDescription: "Lebipay is a modern digital top-up platform designed to provide instant and automated transactions 24/7. The platform supports various digital products such as mobile credit, data packages, e-wallets, game vouchers, electricity tokens, and more. Built with a focus on speed, security, and user-friendly design, Lebipay offers a seamless experience for both end users and members through an integrated balance system, real-time processing, and a powerful admin dashboard for full system control",
        tags: ["TopUp Game", "Digital Transaction Platform", "Fintech"],
        techStack: ["PHP", "MySQL", "Duitku Payment Gateway API", "React"],
        features: [
            "Real-time and fully automated top-up transactions 24/7",
            "Support for multiple digital products (mobile credit, data, e-wallets, games, PLN, vouchers, etc.)",
            "Modern, user-friendly, and responsive UI design"
        ],
        url: "https://lebipay.com/",
        image: "/project/lebipay-com.webp",
    },
    {
        title: "AliansiNews",
        description: "Modern news portal with content management, SEO optimization, and real-time publishing system.",
        longDescription: "AliansiNews is a full-featured news platform with a custom CMS, SEO-optimized rendering, and real-time content publishing.",
        tags: ["CMS", "News", "SEO"],
        techStack: ["PHP", "WordPress"],
        features: [
            "Custom CMS with rich text editor and media management",
            "SEO-optimized server-side rendering",
            "Category-based content organization"
        ],
        url: "https://aliansinews.com/"
    },
];

const ClientProjects = () => {

    const [active, setActive] = useState<ProjectData | null>(null);

    return (
        <section className="py-24 sm:py-32 bg-muted/30">
            <div className="box-container section-padding">
                <ScrollReveal>
                    <span className="text-subtag">Client Work</span>
                    <h2 className="text-info-subtag">
                        Collaboration &amp; client projects
                    </h2>
                </ScrollReveal>

                <div className="mt-12 grid sm:grid-cols-2 gap-6">
                    {projects.map((p, i) => (
                        <ScrollReveal key={p.title} delay={i * 0.08}>
                            <div className="card-shadow card-client-project overflow-hidden">
                                <div className="h-[250px] overflow-hidden mb-5">
                                    {p.image
                                        ? <img src={p.image} alt={p.title} className="w-full object-cover" />
                                        : <div className="w-full h-full bg-image-project mb-5">
                                            <span>{p.title[0]}</span>
                                        </div>
                                    }
                                </div>
                                <h3 className="!text-lg title-card-project px-4">{p.title}</h3>
                                <p className="desc-card-project text-elipsis-2 px-4">{p.description}</p>
                                <div className="flex flex-wrap gap-2 mt-3 px-4">
                                    {p.tags.map((t) => (
                                        <span key={t} className="tags-card">{t}</span>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setActive(p)}
                                    className="view-button-project m-4"
                                >
                                    View Details <ArrowRight size={14} />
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

export default ClientProjects