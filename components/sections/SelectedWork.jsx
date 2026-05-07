"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "../ui/SectionWrapper";
import VideoCard from "../ui/VideoCard";

/**
 * Work categories
 */
const categories = [
    { id: "all", label: "All" },
    { id: "brand", label: "Brand Films" },
    { id: "corporate", label: "Corporate Videos" },
    { id: "ads", label: "Digital Ads" },
    { id: "reels", label: "Reels & Shorts" },
];

/**
 * Work samples data
 */
const works = [
    {
        id: 1,
        title: "Annual Brand Film 2024",
        category: "brand",
        categoryLabel: "Brand Films",
        thumbnail: "/work/brand-film.jpg",
    },
    {
        id: 2,
        title: "Corporate Summit Highlights",
        category: "corporate",
        categoryLabel: "Corporate Videos",
        thumbnail: "/work/corporate.jpg",
    },
    {
        id: 3,
        title: "Product Launch Campaign",
        category: "ads",
        categoryLabel: "Digital Ads",
        thumbnail: "/work/product-launch.jpg",
    },
    {
        id: 4,
        title: "Leadership Series",
        category: "corporate",
        categoryLabel: "Corporate Videos",
        thumbnail: "/work/leadership.jpg",
    },
    {
        id: 5,
        title: "Summer Campaign Teaser",
        category: "ads",
        categoryLabel: "Digital Ads",
        thumbnail: "/work/summer-campaign.jpg",
    },
    {
        id: 6,
        title: "Brand Story Documentary",
        category: "brand",
        categoryLabel: "Brand Films",
        thumbnail: "/work/documentary.jpg",
    },
];

/**
 * Selected Work Section
 */
export default function SelectedWork() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredWorks =
        activeCategory === "all"
            ? works
            : works.filter((work) => work.category === activeCategory);

    return (
        <SectionWrapper id="work" className="bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Selected <span className="gradient-text">Work</span>
                    </h2>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`
                px-5 py-2 rounded-full text-sm font-medium
                transition-all duration-300
                ${activeCategory === cat.id
                                    ? "gradient-bg text-white"
                                    : "bg-white/5 text-[#A0A0A0] hover:bg-white/10 hover:text-white"
                                }
              `}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Work Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredWorks.map((work, index) => (
                            <VideoCard
                                key={work.id}
                                title={work.title}
                                category={work.categoryLabel}
                                thumbnail={work.thumbnail}
                                index={index}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
