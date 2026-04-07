'use client'

import { useEffect, useState } from "react";
import ToggleTheme from "./ToggleTheme";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { label: "Work", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Stack", href: "#stack" },
    { label: "About", href: "#about" },
];

const Header = () => {

    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-[var(--surface-elevated)]/90 backdrop-blur-md shadow-sm"
                : "bg-transparent"
                }`}
        >
            <nav className="box-container w-full flex items-center justify-between h-16 section-padding">
                <a href="/">
                    <img src="/icon/logo.png" alt="logo" className="max-w-[35px] object-cover" />
                </a>

                {/* desktop menu */}
                <div className="hidden sm:flex items-center gap-8">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors duration-200"
                        >
                            {l.label}
                        </a>
                    ))}
                    {/* <ToggleTheme /> */}
                    <a
                        href="#contact"
                        className="text-sm font-medium px-5 py-2 rounded-xl bg-[var(--primary)] text-[#fafaff] hover:opacity-90 transition-opacity active:scale-[0.97]"
                    >
                        Let's Talk
                    </a>
                </div>

                {/* button mobile menu  */}
                <div className="flex sm:hidden items-center gap-2">
                    <button
                        className="text-[var(--foreground)] cursor-pointer"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            {/* list menu mobile */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="sm:hidden box-container bg-[var(--background) backdrop-blur-sm px-6 pb-6 pt-2 space-y-4 z-20"
                    >
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setMobileOpen(false)}
                                className="block text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                            >
                                {l.label}
                            </a>
                        ))}

                        <a
                            href="#contact"
                            onClick={() => setMobileOpen(false)}
                            className="block text-sm font-medium px-5 py-2.5 rounded-xl bg-[var(--primary)] text-[var(--foreground)] text-center hover:scale-[99%] transition-all"
                        >
                            Let's Talk
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header