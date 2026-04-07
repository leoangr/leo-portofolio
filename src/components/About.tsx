import { CreditCard, Rocket, Zap } from "lucide-react";
import ScrollReveal from "./ScrollReveal"

const badges = [
    { icon: Rocket, label: "Build a Website" },
    { icon: CreditCard, label: "Payment Integration" },
    { icon: Zap, label: "Automation Systems" },
];

const bio = [
    { label: "Name", value: "Leo Anggoro" },
    { label: "Role", value: "Web Developer" },
    { label: "Focus", value: "Building Website" },
    { label: "Location", value: "Indonesia" },
    { label: "Working on", value: "SharelinkTap", link: "https://sharelinktap.com/" },
];

const About = () => {
    return (
        <section id="about" className="py-24 sm:py-32">
            <div className="box-container mx-auto section-padding !max-w-4xl">
                <ScrollReveal>
                    <span className="text-[1rem] font-medium text-[var(--primary)] tracking-wide">About Me</span>
                    <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[var(--foreground)] tracking-tight text-balance">
                        Building products
                    </h2>
                </ScrollReveal>

                <div className="mt-10 grid md:grid-cols-5 gap-10">
                    {/* Left — bio text */}
                    <div className="md:col-span-3 space-y-5">
                        <ScrollReveal delay={0.08}>
                            <p className="text-[var(--muted-foreground)] leading-relaxed text-pretty text-[16px]">
                                I'm a web developer focused on building real-world products. I enjoy creating systems that are not only functional, but also
                                scalable and efficient.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.14}>
                            <p className="text-[var(--muted-foreground)] leading-relaxed text-pretty">
                                I've integrated payment systems like Midtrans, Duitku, and Tripay across multiple
                                products, handling the complexity of webhooks, reconciliation, and error recovery.
                                Whether it's a platform scaling from 10 to 10,000 users or a backend processing
                                thousands of automated tasks — I build with production in mind from day one.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal delay={0.2}>
                            <div className="flex flex-wrap gap-3 pt-2">
                                {badges.map((b) => (
                                    <span
                                        key={b.label}
                                        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/10"
                                    >
                                        <b.icon size={14} />
                                        {b.label}
                                    </span>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>

                    <ScrollReveal delay={0.12} className="md:col-span-2">
                        <div className="rounded-2xl card-shadow p-6 space-y-4">
                            {bio.map((item) => (
                                <div key={item.label}>
                                    <span className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider">{item.label}</span>
                                    {item.link
                                        ? <p className="text-sm font-medium text-[var(--foreground)] mt-0.5">
                                            {item.label} <a href={item.link} target="_blank" className="text-[var(--primary)]">{item.value}</a>
                                        </p>
                                        : <p className="text-sm font-semibold text-[var(--foreground)] mt-0.5">{item.value}</p>
                                    }
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}

export default About