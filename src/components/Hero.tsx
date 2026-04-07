'use client'

import ScrollReveal from "./ScrollReveal"
import StatusActive from "./StatusActive"

const Hero = () => {

    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
            {/* Floating shapes */}
            <div className="absolute top-1/4 right-[10%] w-72 h-72 rounded-full bg-[var(--primary)]/5 blur-3xl animate-float pointer-events-none" />
            <div className="absolute bottom-1/4 left-[5%] w-56 h-56 rounded-full bg-[var(--accent)]/8 blur-3xl animate-float-slow pointer-events-none" />
            <div className="absolute top-1/3 left-1/3 w-4 h-4 rounded-full bg-[var(--primary)]/30 animate-float" />
            <div className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-[var(--accent)]/40 animate-float-slow" />

            <div className="box-container section-padding relative z-10">
                <ScrollReveal>
                    <div className="flex items-center gap-4 mb-6">
                        <div>
                            <span className="text-sm font-medium text-[var(--primary)] tracking-wide">Web Developer</span>
                            <p className="text-xl sm:text-2xl font-bold text-[var(--foreground)] tracking-tight leading-tight">
                                Hi, I'm Leo
                            </p>
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--foreground)] leading-[1.05] max-w-4xl text-balance">
                        I build scalable <span className="text-[var(--primary)]">web apps</span>{" "}
                        {/* <span className="gradient-text">&amp; monetization platforms</span> */}
                    </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.16}>
                    <p className="mt-6 text-lg sm:text-xl text-[var(--muted-foreground)] max-w-2xl text-pretty leading-relaxed">
                        I specialize in building website, payment integrations, and automation systems
                        that generate real value.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.24}>
                    <div className="mt-8 flex items-center gap-3 flex-wrap">
                        <StatusActive />
                        <span className="text-xs text-[var(--muted-foreground)]">📍 Indonesia</span>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.32}>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#products"
                            className="btn-cta-first"
                        >
                            View My Work
                        </a>
                        <a
                            href="#contact"
                            className="btn-cta-second"
                        >
                            Work With Me
                        </a>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}

export default Hero