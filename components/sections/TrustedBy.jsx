"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../ui/SectionWrapper";

/**
 * Client logos data
 */
const clients = [
    { name: "Coca-Cola", logo: "/logos/cocacola.svg" },
    { name: "EXL", logo: "/logos/exl.svg" },
    { name: "HDFC", logo: "/logos/hdfc.svg" },
];

/**
 * Trusted By Section - Client logos
 */
export default function TrustedBy() {
    return (
        <SectionWrapper className="bg-[#0E0E0E]">
            <div className="max-w-6xl mx-auto text-center">
                {/* Section Title */}
                <p className="text-[#A0A0A0] text-lg md:text-xl mb-10 md:mb-14 font-light">
                    Trusted by leading brands and organizations
                </p>

                {/* Logo Grid */}
                <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 lg:gap-20">
                    {clients.map((client, index) => (
                        <motion.div
                            key={client.name}
                            className="group cursor-pointer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            {/* Logo Placeholder - Replace with actual SVG logos */}
                            <div
                                className="
                  w-32 h-16 md:w-40 md:h-20
                  flex items-center justify-center
                  opacity-50 group-hover:opacity-100
                  grayscale group-hover:grayscale-0
                  transition-all duration-300
                  group-hover:scale-110
                "
                            >
                                {/* Placeholder text for logo */}
                                <span className="text-xl md:text-2xl font-bold text-white/60 tracking-wider">
                                    {client.name}
                                </span>

                                {/* When you have actual logos, use this instead:
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-full object-contain"
                />
                */}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
