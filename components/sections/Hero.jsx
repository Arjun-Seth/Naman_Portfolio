"use client";

import { motion } from "framer-motion";
import Button from "../ui/Button";

/**
 * Hero Section - Full viewport with video background
 */
export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                {/* 
          Option 1: Local Video File
          Place your video in /public/hero-bg.mp4
        */}
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/hero-poster.jpg"
                >
                    <source src="/hero-bg.mp4" type="video/mp4" />
                </video>

                {/* 
          Option 2: Vimeo Background Video (Uncomment when ready)
          Replace VIDEO_ID with your Vimeo video ID
        
        <iframe
          src="https://player.vimeo.com/video/VIDEO_ID?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1"
          className="absolute inset-0 w-full h-full scale-150"
          style={{ 
            border: 'none',
            pointerEvents: 'none'
          }}
          allow="autoplay; fullscreen"
          allowFullScreen
        />
        */}

                {/* Fallback gradient background (shows if video fails to load) */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0E0E0E] via-[#1a1a2e] to-[#0E0E0E]">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
                </div>
            </div>

            {/* Dark Overlay for Readability */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/50 to-[#0E0E0E]" />

            {/* Content */}
            <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Main Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6">
                        Crafting high-impact videos
                        <br />
                        <span className="gradient-text">for modern brands.</span>
                    </h1>

                    {/* Subheading */}
                    <motion.p
                        className="text-lg sm:text-xl md:text-2xl text-[#A0A0A0] mb-10 font-light tracking-wide"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    >
                        Corporate Films · Brand Ads · Digital Campaigns
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        <Button variant="primary" size="lg" href="#showreel">
                            Watch Showreel
                        </Button>
                        <Button variant="secondary" size="lg" href="#contact">
                            Contact Me
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    <motion.div
                        className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
