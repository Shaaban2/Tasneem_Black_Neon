"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-black overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 group">
                            <Image
                                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000"
                                alt="Tasneem"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-accent/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                        {/* Decor elements */}
                        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-accent rounded-2xl -z-10 hidden lg:block" />
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-white">
                            Hi, I'm Tasneem.
                        </h2>
                        <div className="space-y-6 text-lg md:text-xl text-gray-400 font-sans leading-relaxed">
                            <p>
                                I bridge the gap between <span className="text-white font-semibold">"Corporate Professional"</span> and <span className="text-accent font-semibold">"Creative Playfulness."</span>
                            </p>
                            <p>
                                With over 5 years of experience in graphic design and digital art, I help small businesses look like industry leaders without losing their authentic soul.
                            </p>
                            <p>
                                When I'm not designing, you can find me exploring typography books, experimenting with 3D art, or drinking an unhealthy amount of coffee.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
