import { accountEmail } from "@/utils/export.env"
import ScrollReveal from "./ScrollReveal"

const CTA = () => {
    return (
        <section id="contact" className="py-24 sm:py-32">
            <div className="box-container section-padding text-center max-w-2xl">
                <ScrollReveal>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--foreground)] tracking-tight text-balance leading-[1.1]">
                        Let's build something{" "} <br />
                        <span className="text-[var(--primary)]">great together.</span>
                    </h2>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                    <p className="mt-5 text-[var(--muted-foreground)] text-lg text-pretty">
                        Have a website idea, need a payment integration, or looking for a reliable developer? I'm open to new projects and collaborations.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.18}>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <a
                            href={`mailto:${accountEmail}`}
                            className="btn-cta-first"
                        >
                            Contact Me
                        </a>
                        <a
                            href={`mailto:${accountEmail}?subject=Hiring Inquiry`}
                            className="btn-cta-second"
                        >
                            Hire Me
                        </a>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}

export default CTA