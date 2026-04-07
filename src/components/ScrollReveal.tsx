'use client'

import { ReactNode } from "react";
import { motion } from "framer-motion"

interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "left" | "right";
}

const dirMap = {
    up: { y: 18, x: 0 },
    left: { y: 0, x: -18 },
    right: { y: 0, x: 18 },
};

const ScrollReveal = ({ children, className, delay = 0, direction = "up" }: ScrollRevealProps) => {
    const d = dirMap[direction];
    return (
        <motion.div
            initial={{ opacity: 0, y: d.y, x: d.x, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.6,
                delay,
                ease: [0.16, 1, 0.3, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export default ScrollReveal