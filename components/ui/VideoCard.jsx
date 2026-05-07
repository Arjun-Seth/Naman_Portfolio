"use client";

import { motion } from "framer-motion";

/**
 * Video Card Component for Selected Work grid
 */
export default function VideoCard({
    thumbnail = "/placeholder-video.jpg",
    title,
    category,
    index = 0,
}) {
    return (
        <motion.div
            className="group relative overflow-hidden rounded-xl bg-white/5 cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
            }}
            whileHover={{ scale: 1.02 }}
        >
            {/* Thumbnail */}
            <div className="aspect-video relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${thumbnail})` }}
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center">
                        <svg
                            className="w-6 h-6 text-white ml-1"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <span className="text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">
                    {category}
                </span>
                <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-[#2CB9FF] transition-colors duration-300">
                    {title}
                </h3>
            </div>
        </motion.div>
    );
}
