"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../ui/SectionWrapper";

/**
 * Testimonials data
 */
const testimonials = [
    {
        id: 1,
        quote:
            "Professional, fast, and delivers exactly what the brand needs. Every project exceeded our expectations.",
        author: "Marketing Lead",
        company: "EXL",
    },
    {
        id: 2,
        quote:
            "Exceptional storytelling ability. The brand film captured our essence perfectly and resonated with our audience.",
        author: "Brand Manager",
        company: "HDFC",
    },
    {
        id: 3,
        quote:
            "Creative, reliable, and understands the corporate world. A go-to partner for all our video content needs.",
        author: "Communications Director",
        company: "Coca-Cola India",
    },
];

/**
 * Testimonials Section
 */
export default function Testimonials() {
    return (
        <SectionWrapper className="bg-[#0E0E0E]">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                        Client <span className="gradient-text">Testimonials</span>
                    </h2>
                </motion.div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            className="relative p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            whileHover={{ y: -5 }}
                        >
                            {/* Quote Icon */}
                            <div className="absolute -top-3 -left-1 text-6xl text-purple-500/20 font-serif">
                                "
                            </div>

                            {/* Quote Text */}
                            <p className="text-[#EDEDED] text-lg leading-relaxed mb-6 relative z-10">
                                "{testimonial.quote}"
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                                    {testimonial.author[0]}
                                </div>
                                <div>
                                    <p className="text-white font-medium">{testimonial.author}</p>
                                    <p className="text-[#A0A0A0] text-sm">{testimonial.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
