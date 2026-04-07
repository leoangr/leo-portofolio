import { Code2, CreditCard, LayoutDashboard, ShieldCheck, Workflow } from "lucide-react";
import ScrollReveal from "./ScrollReveal"

const services = [
  { icon: Code2, title: "Website Development", desc: "Building full stack websites with scalable architecture." },
  { icon: CreditCard, title: "Payment Integration", desc: "Duitku, Tripay, Midtrans — seamless payment gateway integration." },
  { icon: LayoutDashboard, title: "Admin Dashboards", desc: "Data-rich admin panels with analytics, CRUD operations, and role-based access control." },
  { icon: Workflow, title: "API & Automation", desc: "RESTful APIs, cron jobs, and backend automation pipelines that keep your systems running." },
  { icon: ShieldCheck, title: "Auth Systems", desc: "JWT, OTP, 2FA — production-grade authentication and authorization systems." },
];

const Services = () => {
    return (
        <section id="services" className="py-24 sm:py-32 bg-muted/30">
            <div className="box-container section-padding">
                <ScrollReveal>
                    <span className="text-subtag">What I Do</span>
                    <h2 className="text-info-subtag">
                        Services &amp; expertise
                    </h2>
                </ScrollReveal>

                <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {services.map((s, i) => (
                        <ScrollReveal key={s.title} delay={i * 0.07}>
                            <div className="card-shadow !bg-transparent rounded-2xl p-6 h-full hover:shadow-md transition-shadow duration-300">
                                <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                    <s.icon size={20} className="text-[var(--primary)]" />
                                </div>
                                <h3 className="text-base font-bold text-[var(--foreground)]">{s.title}</h3>
                                <p className="mt-2 text-sm text-[var(--muted-foreground)] leading-relaxed">{s.desc}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services