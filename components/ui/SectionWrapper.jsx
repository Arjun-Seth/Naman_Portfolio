"use client";

import { motion } from "framer-motion";

/**
 * Section Wrapper with scroll-triggered animations
 */
export default function SectionWrapper({
    children,
    id,
    className = "",
    delay = 0,
}) {
    return (
        <motion.section
            id={id}
            className={`section-padding ${className}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
                duration: 0.7,
                delay,
                ease: [0.25, 0.1, 0.25, 1],
            }}
        >
            {children}
        </motion.section>
    );
}
