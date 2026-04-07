import StatusActive from "@/components/StatusActive";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const ProfileTree = () => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center gap-3 pt-4"
        >
            {/* <div className="w-18 h-18 rounded-full flex items-center justify-center text-primary-foreground card-shadow !bg-[#0a0e1a] ">
                <img src="/icon/logo.png" alt="logo" className="max-w-[30px] object-cover" />
            </div> */}
            <div>
                <h1 className="text-2xl font-bold text-foreground">Hi, I'm Leo</h1>
                <p className="text-sm font-medium text-[var(--muted-foreground)]">Web Developer</p>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed max-w-xs text-pretty">
                I build a website, payment systems, and automation tools.
            </p>
            <StatusActive
                textColor="text-[var(--primary)]"
                backgroundColor="bg-[var(--primary)]"
            />
        </motion.div>
    )
}

export default ProfileTree