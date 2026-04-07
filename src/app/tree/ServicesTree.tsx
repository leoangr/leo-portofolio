import { fadeUp } from "@/utils/motion.variant"
import { Briefcase, ChevronDown, Code2, CreditCard, Globe, LayoutDashboard, ShieldCheck, Workflow } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react";
import { phoneNumber } from "@/utils/export.env";

const services = [
    { icon: Globe, title: "Website Development" },
    { icon: CreditCard, title: "Payment Gateway Integration" },
    { icon: LayoutDashboard, title: "Admin Dashboard Systems" },
    { icon: Workflow, title: "API & Automation" },
    { icon: ShieldCheck, title: "Auth Systems (JWT / OTP / 2FA)" },
];

const ServicesTree = () => {

    const [expandedSection, setExpandedSection] = useState<string | null>(null);
    const toggle = (id: string) => setExpandedSection((p) => (p === id ? null : id));

    useEffect(() => {
        setExpandedSection("services");
    }, []);

    return (
        <motion.section
            id="services"
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="w-full"
        >
            <button
                onClick={() => toggle("services")}
                className="flex items-center justify-between w-full text-left mb-3"
            >
                <span className="title-sub">Services</span>
                <ChevronDown
                    size={14}
                    className={`text-muted-foreground transition-transform duration-200 ${expandedSection === "services" ? "rotate-180" : ""}`}
                />
            </button>
            <AnimatePresence>
                {(expandedSection === "services") && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden grid grid-cols-2 gap-2"
                    >
                        {services.map((s) => (
                            <div
                                key={s.title}
                                className="flex items-center card-shadow gap-2.5 rounded-xl p-3 "
                            >
                                <s.icon size={16} className="text-[var(--primary)] shrink-0" />
                                <span className="text-xs font-medium text-[var(--foreground)] leading-tight text-elipsis-2">{s.title}</span>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
            <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-2xl card-shadow !bg-[var(--primary)] text-[#fafaff] text-sm font-semibold transition-all hover:scale-[0.98]"
            >
                <Briefcase size={16} /> Hire Me
            </a>
        </motion.section>
    )
}

export default ServicesTree