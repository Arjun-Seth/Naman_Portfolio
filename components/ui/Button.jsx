"use client";

import { motion } from "framer-motion";

/**
 * Reusable Button Component
 * @param {string} variant - "primary" (gradient) | "secondary" (outline)
 * @param {string} size - "sm" | "md" | "lg"
 * @param {string} href - Optional link URL
 * @param {function} onClick - Optional click handler
 */
export default function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    onClick,
    className = "",
    ...props
}) {
    const baseStyles = `
    inline-flex items-center justify-center
    font-semibold rounded-full
    transition-all duration-300 ease-out
    cursor-pointer select-none
  `;

    const sizeStyles = {
        sm: "px-5 py-2 text-sm",
        md: "px-7 py-3 text-base",
        lg: "px-9 py-4 text-lg",
    };

    const variantStyles = {
        primary: `
      gradient-bg text-white
      hover:shadow-lg hover:shadow-purple-500/30
      hover:scale-105
    `,
        secondary: `
      bg-transparent border border-white/20
      text-white hover:border-white/40
      hover:bg-white/5
    `,
    };

    const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

    const MotionComponent = href ? motion.a : motion.button;

    return (
        <MotionComponent
            href={href}
            onClick={onClick}
            className={combinedStyles}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}
