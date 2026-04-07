import ScrollReveal from "./ScrollReveal"

const categories = [
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "TypeScript"] },
  { label: "Backend", items: ["Node.js", "PHP", "REST API", "Cron Jobs"] },
  { label: "Database", items: ["MySQL", "PostgreSQL"] },
  { label: "Payments", items: ["Midtrans", "Duitku", "Tripay"] },
  { label: "Auth & Security", items: ["JWT", "OTP", "2FA"] },
  { label: "Tools", items: ["Git", "GitHub", "Vercel", "Postman"] },
  { label: "CMS", items: ["WordPress"] }
];

const TechStack = () => {
    return (
        <section id="stack" className="py-24 sm:py-32">
            <div className="box-container section-padding">
                <ScrollReveal>
                    <span className="text-subtag">Tech Stack</span>
                    <h2 className="text-info-subtag">
                        Tools I work with
                    </h2>
                </ScrollReveal>

                <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((cat, i) => (
                        <ScrollReveal key={cat.label} delay={i * 0.06}>
                            <div className="space-y-3">
                                <h3 className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">{cat.label}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {cat.items.map((item) => (
                                        <span
                                            key={item}
                                            className="card-shadow  text-sm font-medium px-3.5 py-2 rounded-xl !bg-[var(--surface-elevated)] text-[var(--foreground)] hover:border-primary/20 transition-all duration-200"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TechStack