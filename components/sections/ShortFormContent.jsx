"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../ui/SectionWrapper";
import ShortFormCard from "../ui/ShortFormCard";

/**
 * Short-form content data
 */
const shortFormVideos = [
    {
        id: 1,
        videoSrc: "/reels/reel-1.mp4",
        poster: "/reels/poster-1.jpg",
        caption: "Instagram Reel · Engagement Campaign",
    },
    {
        id: 2,
        videoSrc: "/reels/reel-2.mp4",
        poster: "/reels/poster-2.jpg",
        caption: "YouTube Shorts · Product Reveal",
    },
    {
        id: 3,
        videoSrc: "/reels/reel-3.mp4",
        poster: "/reels/poster-3.jpg",
        caption: "Instagram Reel · Brand Story",
    },
    {
        id: 4,
        videoSrc: "/reels/reel-4.mp4",
        poster: "/reels/poster-4.jpg",
        caption: "YouTube Shorts · Event Highlight",
    },
    {
        id: 5,
        videoSrc: "/reels/reel-5.mp4",
        poster: "/reels/poster-5.jpg",
        caption: "Instagram Reel · Testimonial",
    },
    {
        id: 6,
        videoSrc: "/reels/reel-6.mp4",
        poster: "/reels/poster-6.jpg",
        caption: "YouTube Shorts · Behind the Scenes",
    },
];

/**
 * Short-Form Content Section
 */
export default function ShortFormContent() {
    return (
        <SectionWrapper id="short-form" className="bg-[#0E0E0E]">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Short-Form Content That{" "}
                        <span className="gradient-text">Drives Attention</span>
                    </h2>
                    <p className="text-[#A0A0A0] text-lg md:text-xl max-w-3xl mx-auto mt-4 font-light">
                        High-performance edits for Instagram Reels, YouTube Shorts, and
                        brand-led social campaigns.
                    </p>
                </motion.div>

                {/* Video Grid - Responsive */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 md:gap-8 justify-items-center">
                    {shortFormVideos.map((video, index) => (
                        <div key={video.id} className="w-full max-w-[280px]">
                            <ShortFormCard
                                videoSrc={video.videoSrc}
                                poster={video.poster}
                                caption={video.caption}
                                index={index}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
