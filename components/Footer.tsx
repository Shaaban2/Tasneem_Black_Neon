"use client";

import { motion } from "framer-motion";
import { Linkedin, Instagram, Twitter, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="contact" className="bg-zinc-950 pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
                        Ready to stand out?
                    </h2>

                    <a
                        href="mailto:tasneem@example.com"
                        className="text-2xl md:text-4xl font-sans text-gray-400 hover:text-accent transition-colors border-b-2 border-transparent hover:border-accent inline-block pb-2 mb-12"
                    >
                        tasneem@example.com
                    </a>

                    <div className="flex justify-center gap-8 mb-20 text-white">
                        <Link href="#" className="p-4 rounded-full border border-white/10 hover:bg-accent hover:text-black hover:border-accent transition-all duration-300">
                            <Linkedin size={24} />
                        </Link>
                        <Link href="#" className="p-4 rounded-full border border-white/10 hover:bg-accent hover:text-black hover:border-accent transition-all duration-300">
                            <Instagram size={24} />
                        </Link>
                        <Link href="#" className="p-4 rounded-full border border-white/10 hover:bg-accent hover:text-black hover:border-accent transition-all duration-300">
                            <Twitter size={24} />
                        </Link>
                    </div>
                </motion.div>

                <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm border-t border-white/5 pt-8">
                    <p>© 2025 Tasneem's Graphics. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
