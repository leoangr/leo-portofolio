'use client'

import { motion } from "framer-motion"
import { ArrowLeft, ExternalLink, Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect } from "react"

const NotFound = () => {

    const location = usePathname();

    useEffect(() => {
        console.error("404 Error: User attempted to access non-existent route:", location);
    }, [location]);

    return (
        <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-md w-full"
            >
                {/* Gradient 404 */}
                <motion.h1
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-8xl md:text-9xl font-extrabold text-[var(--primary)] mb-4 tracking-tight"
                >
                    404
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xl md:text-2xl font-semibold text-[var(--foreground)] mb-2"
                >
                    Page not found
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-[var(--muted-foreground)] mb-8"
                >
                    The page <span className="text-[var(--primary)] font-mono text-sm">{location}</span> doesn't exist or has been moved.
                </motion.p>

                {/* Action buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-3 justify-center"
                >
                    <Link
                        href="/"
                        className="flex flex-row gap-2 justify-center btn-cta-first"
                    >
                        <Home className="w-4 h-4" />
                        Back to Portfolio
                    </Link>
                    <Link
                        href="/links"
                        className="flex flex-row gap-2 justify-center items-center btn-cta-second"
                    >
                        <ExternalLink className="w-4 h-4" />
                        My Links
                    </Link>
                </motion.div>

                {/* Go back */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    onClick={() => window.history.back()}
                    className="mt-6 inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors cursor-pointer"
                >
                    <ArrowLeft className="w-3 h-3" />
                    Go back
                </motion.button>
            </motion.div>
        </div>
    )
}

export default NotFound