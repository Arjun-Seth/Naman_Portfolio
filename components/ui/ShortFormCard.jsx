"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

/**
 * Short Form Card - 9:16 aspect ratio with autoplay video
 */
export default function ShortFormCard({
    videoSrc,
    poster,
    caption,
    index = 0,
}) {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Intersection Observer for lazy loading
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        video.play().catch(() => {
                            // Autoplay failed, show poster as fallback
                            video.classList.add("hidden");
                        });
                    } else {
                        video.pause();
                    }
                });
            },
            { threshold: 0.5 }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <motion.div
            className="group relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
            }}
        >
            {/* Video Container - 9:16 Aspect Ratio */}
            <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-xl group-hover:shadow-2xl group-hover:shadow-purple-500/10 transition-all duration-300 group-hover:scale-[1.02]">
                <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    poster={poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                >
                    {videoSrc && <source src={videoSrc} type="video/mp4" />}
                </video>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Optional: Play indicator */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Caption */}
            {caption && (
                <p className="mt-3 text-sm text-[#A0A0A0] text-center">
                    {caption}
                </p>
            )}
        </motion.div>
    );
}
