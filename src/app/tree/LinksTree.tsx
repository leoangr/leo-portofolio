import { Briefcase, ExternalLink, Package, Rocket, Wrench } from "lucide-react"
import { motion, Variants } from "framer-motion";
import { fadeUp } from "@/utils/motion.variant";
import { phoneNumber } from "@/utils/export.env";

const mainLinks = [
    { icon: Rocket, label: "View My Portfolio", href: "/", external: false },
    { icon: Briefcase, label: "Hire Me / Work With Me", href: `https://wa.me/${phoneNumber}`, external: true },
    { icon: Package, label: "My Products", href: "#products" },
    { icon: Wrench, label: "Web Development Services", href: "#services" },
];

const LinksTree = () => {
    return (
        <div className="w-full flex flex-col gap-3 mt-8">
            {mainLinks.map((link, i) => (
                <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center gap-3 w-full px-5 py-4 rounded-2xl card-shadow transition-all duration-200"
                >
                    <div className="w-9 h-9 rounded-xl bg-[var(--primary/10)] flex items-center justify-center shrink-0">
                        <link.icon size={18} className="text-[var(--primary)]" />
                    </div>
                    <span className="text-sm font-semibold text-foreground flex-1">{link.label}</span>
                    <ExternalLink size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
            ))}
        </div>
    )
}

export default LinksTree