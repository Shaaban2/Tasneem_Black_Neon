"use client";

import { motion } from "framer-motion";

const items = ["BRANDING", "UI/UX DESIGN", "ILLUSTRATION", "STRATEGY"];

export default function Marquee() {
    return (
        <div className="w-full py-12 bg-black border-y border-white/5 overflow-hidden">
            <div className="relative flex overflow-x-hidden">
                <motion.div
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex whitespace-nowrap"
                >
                    {[...items, ...items, ...items, ...items].map((item, index) => (
                        <div key={index} className="flex items-center mx-8">
                            <span className="text-6xl md:text-8xl font-display font-bold text-stroke hover:text-stroke-hover transition-colors cursor-default select-none">
                                {item}
                            </span>
                            <span className="ml-8 text-accent text-4xl">•</span>
                        </div>
                    ))}
                </motion.div>

                {/* Second copy for seamless loop */}
                <motion.div
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex whitespace-nowrap absolute top-0 left-full"
                >
                    {[...items, ...items, ...items, ...items].map((item, index) => (
                        <div key={index} className="flex items-center mx-8">
                            <span className="text-6xl md:text-8xl font-display font-bold text-stroke hover:text-stroke-hover transition-colors cursor-default select-none">
                                {item}
                            </span>
                            <span className="ml-8 text-accent text-4xl">•</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
