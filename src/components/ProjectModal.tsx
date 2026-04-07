'use client'

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import { FaGithub } from "react-icons/fa";

export interface ProjectData {
    title: string;
    description: string;
    longDescription?: string;
    tags: string[];
    techStack?: string[];
    features?: string[];
    challenges?: string;
    impact?: string;
    url?: string;
    image?: string;
    githubUrl?: string;
}

interface ProjectModalProps {
    project: ProjectData | null;
    onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (project) {
            document.addEventListener("keydown", handler);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handler);
            document.body.style.overflow = "";
        };
    }, [project, onClose]);

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <div className="absolute inset-0 bg-[var(--secondary)]/60 backdrop-blur-sm" />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: 10 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto !bg-[var(--background)] rounded-2xl card-shadow"
                    >
                        {/* Header image */}
                        <div className="relative bg-gradient-to-br from-[var(--primary)]/10 to-[var(--accent)]/10 flex items-center justify-center overflow-hidden rounded-t-2xl">
                            <div className="h-[40vh] mb-5">
                                {project.image
                                    ? <img src={project.image} alt={project.title} className="w-full object-cover" />
                                    : <div className="flex items-center text-6xl font-bold text-[var(--primary)]/20 w-full h-full">
                                        {project.title[0]}
                                    </div>
                                }
                            </div>
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-xl bg-[var(--surface-elevated)]/80 backdrop-blur-sm border border-border/50 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors active:scale-95"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="p-6 sm:p-8 space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-[var(--foreground)] text-balance">{project.title}</h2>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {project.tags.map((t) => (
                                        <span key={t} className="text-xs font-medium px-3 py-1 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <p className="text-[var(--muted-foreground)] text-pretty leading-relaxed">
                                {project.longDescription || project.description}
                            </p>

                            {project.features && (
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-2">Key Features</h3>
                                    <ul className="space-y-1.5">
                                        {project.features.map((f) => (
                                            <li key={f} className="text-sm text-[var(--muted-foreground)] flex items-start gap-2">
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--primary)] shrink-0" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {project.techStack && (
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-2">Tech Stack</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((t) => (
                                            <span key={t} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[var(--muted)] text-[var(--muted-foreground)]">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {project.challenges && (
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-2">Challenges Solved</h3>
                                    <p className="text-sm text-[var(--muted-foreground)]">{project.challenges}</p>
                                </div>
                            )}

                            {project.impact && (
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-2">Impact</h3>
                                    <p className="text-sm text-[var(--muted-foreground)]">{project.impact}</p>
                                </div>
                            )}

                            <div className="flex items-center gap-2 ">
                                {project.url && (
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--foreground)] hover:opacity-90 transition-opacity active:scale-[0.97]"
                                    >
                                        Visit Website <ExternalLink size={14} />
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-xl bg-[#161616] text-[var(--foreground)] hover:opacity-90 transition-opacity active:scale-[0.97]"
                                    >
                                        Source Code <FaGithub size={14} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default ProjectModal