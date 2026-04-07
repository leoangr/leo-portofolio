import { accountEmail, accountGithub, accountLinkedin } from "@/utils/export.env";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { icon: FaGithub, href: `${accountGithub}`, label: "GitHub" },
  { icon: FaLinkedin, href: `${accountLinkedin}`, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${accountEmail}`, label: "Email" },
];

const Footer = () => {
    return (
        <footer className="py-8">
            <div className="box-container section-padding flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-[var(--muted-foreground)]">
                    © {new Date().getFullYear()} — Built by leo.
                </p>
                <div className="flex items-center gap-4">
                    {links.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            target="_blank"
                            aria-label={l.label}
                            className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors active:scale-95"
                        >
                            <l.icon size={18} />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}

export default Footer