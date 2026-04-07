import { fadeUp } from "@/utils/motion.variant"
import { ChevronDown, ExternalLink } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react";

const products = [
  {
    name: "SharelinkTap",
    desc: "Platform dukungan digital yang menghubungkan kreator dengan pendukung mereka melalui interaksi real-time",
    tags: ["Hybrid", "Mediashare", "Monetization", "Creator"],
    url: "https://sharelinktap.com/",
  },
];

const ProductTree = () => {

    const [expandedSection, setExpandedSection] = useState<string | null>(null);
    const toggle = (id: string) => setExpandedSection((p) => (p === id ? null : id));

    useEffect(() => {
        setExpandedSection("products")
    }, []);

    return (
        <motion.section
            id="products"
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="w-full"
        >
            <button
                onClick={() => toggle("products")}
                className="flex items-center justify-between w-full text-left mb-3"
            >
                <span className="title-sub">My Products</span>
                <ChevronDown
                    size={14}
                    className={`text-muted-foreground transition-transform duration-200 ${expandedSection === "products" ? "rotate-180" : ""}`}
                />
            </button>
            <AnimatePresence>
                {(expandedSection === "products") && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col gap-3"
                    >
                        {products.map((p) => (
                            <div
                                key={p.name}
                                className="card-shadow rounded-2xl p-5"
                            >
                                <h3 className="text-base font-[600] text-[var(--foreground)]">{p.name}</h3>
                                <p className="mt-1 text-[14px] text-[var(--muted-foreground)] leading-relaxed text-elipsis-2">{p.desc}</p>
                                <div className="flex flex-wrap gap-1.5 mt-3">
                                    {p.tags.map((t) => (
                                        <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[var(--primary)]/10 text-[var(--primary)]">{t}</span>
                                    ))}
                                </div>
                                <a
                                    href={p.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:gap-2 transition-all"
                                >
                                    Visit App <ExternalLink size={12} />
                                </a>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    )
}

export default ProductTree