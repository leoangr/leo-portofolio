import { fadeUp } from "@/utils/motion.variant"
import { motion } from "framer-motion"

const FooterTree = () => {
    return (
        <motion.footer
            custom={8}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-center pt-4 pb-2"
        >
            <p className="text-xs text-[var(--muted-foreground)]">
                Built by <span className="font-semibold text-[var(--foreground)]">Leo</span>
            </p>
            <a href="/" className="text-[11px] text-[var(--primary)] hover:underline mt-1 inline-block">
                Open main portfolio →
            </a>
        </motion.footer>
    )
}

export default FooterTree