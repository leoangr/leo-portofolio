import { accountEmail, accountGithub, accountLinkedin, phoneNumber } from "@/utils/export.env";
import { fadeUp } from "@/utils/motion.variant"
import { motion } from "framer-motion"
import { Mail, MessageCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socials = [
  { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${phoneNumber}` },
  { icon: Mail, label: "Email", href: `mailto:${accountEmail}` },
  { icon: FaGithub, label: "GitHub", href: accountGithub },
  { icon: FaLinkedin, label: "LinkedIn", href: accountLinkedin },
];

const ContactTree = () => {
    return (
        <motion.section custom={7} variants={fadeUp} initial="hidden" animate="show" className="w-full">
            <span className="title-sub mb-3 block">Contact</span>
            <div className="grid grid-cols-2 gap-2">
                {socials.map((s) => (
                    <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl p-3 card-shadow hover:scale-[97%] transition-all"
                    >
                        <s.icon size={16} className="text-[var(--primary)]" />
                        <span className="text-xs font-medium text-[var(--foreground)]">{s.label}</span>
                    </a>
                ))}
            </div>
        </motion.section>
    )
}

export default ContactTree