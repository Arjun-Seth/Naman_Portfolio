"use client";

import SectionWrapper from "../ui/SectionWrapper";

/**
 * Showreel Section - Featured video player
 */
export default function Showreel() {
    return (
        <SectionWrapper id="showreel" className="bg-[#0E0E0E]">
            <div className="max-w-5xl mx-auto">
                {/* Section Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
                    Brand & Commercial Showreel —{" "}
                    <span className="gradient-text">2025</span>
                </h2>

                {/* Video Container */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl">
                    {/* Video Placeholder - Replace with Vimeo embed */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] to-[#0E0E0E]">
                        {/* Play Button Placeholder */}
                        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full gradient-bg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 shadow-lg shadow-purple-500/30">
                            <svg
                                className="w-8 h-8 md:w-10 md:h-10 text-white ml-1"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>

                        {/* Placeholder Text */}
                        <div className="absolute bottom-6 left-6 text-[#A0A0A0] text-sm">
                            Click to play showreel
                        </div>
                    </div>

                    {/* Example iframe for Vimeo (commented out) */}
                    {/* 
          <iframe
            src="https://player.vimeo.com/video/YOUR_VIDEO_ID?background=1"
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
          */}
                </div>
            </div>
        </SectionWrapper>
    );
}
