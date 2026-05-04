'use client'

import { useState } from "react";
import ScrollReveal from "./ScrollReveal"
import { ArrowRight } from "lucide-react";
import ProjectModal, { ProjectData } from "./ProjectModal";

const products: ProjectData[] = [
    {
        title: "SharelinkTap",
        description: "Platform dukungan digital yang menghubungkan kreator dengan pendukung mereka melalui interaksi real-time",
        longDescription: "SharelinkTap adalah platform dukungan digital yang menghubungkan creator dengan pendukungnya secara mudah, cepat, dan aman. Kami membantu creator menerima dukungan dalam berbagai bentuk—mulai dari pesan, media, hingga interaksi kreatif—tanpa proses yang rumit. Kami percaya bahwa setiap karya pantas mendapatkan apresiasi. Dengan SharelinkTap, creator dapat fokus berkarya, sementara kami menangani sistem dukungan, pembayaran, dan pengelolaan interaksi dengan pendukung.",
        tags: ["Hybrid", "Mediashare", "Monetization", "Creator"],
        features: [
            "Dukungan Berbayar & Gratis",
            "Interaksi Real-Time",
            "Media Share & Overlay Streaming",
            "Dashboard Creator",
            "Penarikan Dana Transparan",
        ],
        url: "https://sharelinktap.com/",
        image: "/project/sharelinktap-landing.png"
    },
];

const FeaturedProduct = () => {

    const [active, setActive] = useState<ProjectData | null>(null);

    return (
        <section id="products" className="py-24 sm:py-32">
            <div className="box-container section-padding">
                <ScrollReveal>
                    <span className="text-subtag">Featured Products</span>
                    <h2 className="text-info-subtag">
                        Things I've built &amp; own
                    </h2>
                </ScrollReveal>

                <div className="mt-12 grid gap-6">
                    {products.map((p, i) => (
                        <ScrollReveal key={p.title} delay={i * 0.1}>
                            <div className="card-shadow card-project">
                                <div className="w-full sm:w-fit overflow-hidden">
                                    {p.image
                                        ? <img src={p.image} alt={p.title} className="w-full h-32 object-cover" />
                                        : <div className="w-full sm:min-w-48 h-32 bg-image-project mb-5">
                                            <span>{p.title[0]}</span>
                                        </div>
                                    }
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="title-card-project">{p.title}</h3>
                                    <p className="desc-card-project text-elipsis-2">{p.description}</p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {p.tags.map((t) => (
                                            <span key={t} className="tags-card">{t}</span>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => setActive(p)}
                                        className="view-button-project"
                                    >
                                        View Details <ArrowRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>

            <ProjectModal project={active} onClose={() => setActive(null)} />
        </section>
    )
}

export default FeaturedProduct