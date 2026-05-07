"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../ui/SectionWrapper";

/**
 * About Section - Two-column layout
 */
export default function About() {
    return (
        <SectionWrapper id="about" className="bg-[#0a0a0a]">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Portrait Image */}
                    <motion.div
                        className="relative order-2 lg:order-1"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                            {/* Placeholder for portrait - Replace with actual image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] to-[#0E0E0E] flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full gradient-bg mx-auto mb-4 flex items-center justify-center">
                                        <svg
                                            className="w-16 h-16 md:w-20 md:h-20 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={1.5}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                    </div>
                                    <p className="text-[#A0A0A0] text-sm">Portrait Photo</p>
                                </div>
                            </div>

                            {/* Decorative gradient border */}
                            <div className="absolute inset-0 rounded-2xl gradient-border pointer-events-none" />
                        </div>

                        {/* Floating accent */}
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-600/20 rounded-full blur-2xl" />
                    </motion.div>

                    {/* Text Content */}
                    <motion.div
                        className="order-1 lg:order-2"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                            About <span className="gradient-text">Me</span>
                        </h2>

                        <div className="space-y-4 text-[#A0A0A0] text-lg leading-relaxed">
                            <p>
                                I'm a professional video editor specializing in corporate films,
                                brand ads, and digital-first content.
                            </p>
                            <p>
                                I help brands communicate clearly, look premium, and connect
                                with their audience through powerful visuals.
                            </p>
                            <p>
                                With years of experience working with leading organizations, I
                                understand what makes content stand out in today's fast-paced
                                digital landscape.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-white/10">
                            <div>
                                <h4 className="text-3xl md:text-4xl font-bold gradient-text">50+</h4>
                                <p className="text-[#A0A0A0] text-sm mt-1">Projects</p>
                            </div>
                            <div>
                                <h4 className="text-3xl md:text-4xl font-bold gradient-text">20+</h4>
                                <p className="text-[#A0A0A0] text-sm mt-1">Clients</p>
                            </div>
                            <div>
                                <h4 className="text-3xl md:text-4xl font-bold gradient-text">5+</h4>
                                <p className="text-[#A0A0A0] text-sm mt-1">Years</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </SectionWrapper>
    );
}
