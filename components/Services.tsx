"use client";

import { motion } from "framer-motion";
import { PenTool, Layout, Palette } from "lucide-react";

const services = [
    {
        title: "Brand Identity",
        description: "I build memorable visual identities that speak your brand's language. Logs, colors, typography, and brand guidelines.",
        icon: <Palette size={40} />,
    },
    {
        title: "UI/UX Design",
        description: "Designing user-centric websites, apps, and dashboards that look great and work even better.",
        icon: <Layout size={40} />,
    },
    {
        title: "Illustration",
        description: "Custom illustrations for marketing, social media, and editorial content to make you stand out.",
        icon: <PenTool size={40} />,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 md:py-32 bg-zinc-950">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-display font-bold mb-16 text-center text-white"
                >
                    What I Do
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group p-8 md:p-12 border border-white/10 rounded-2xl hover:border-accent transition-colors duration-300 relative bg-black/50 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="mb-6 text-accent group-hover:scale-110 transition-transform duration-300 origin-left">
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-bold font-display text-white mb-4 group-hover:text-accent transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-gray-400 leading-relaxed font-sans">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
