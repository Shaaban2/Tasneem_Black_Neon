"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const projects = [
    {
        id: 1,
        title: "Coffee Shop Rebrand",
        category: "Identity",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000",
        size: "large",
    },
    {
        id: 2,
        title: "Neon Tech UI",
        category: "UI/UX",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
        size: "small",
    },
    {
        id: 3,
        title: "Abstract Art Series",
        category: "Illustration",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000",
        size: "medium",
    },
    {
        id: 4,
        title: "Eco Finance App",
        category: "Product Design",
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=1000",
        size: "medium",
    },
    {
        id: 5,
        title: "Urban Streetwear",
        category: "Brand Strategy",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1000",
        size: "large",
    },
];

export default function Portfolio() {
    const [hoveredProject, setHoveredProject] = useState<number | null>(null);

    return (
        <section id="work" className="py-20 md:py-32 bg-black">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-display font-bold mb-16 text-center"
                >
                    Selected Works
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative group cursor-none overflow-hidden rounded-lg ${project.size === "large" ? "md:col-span-2 lg:col-span-2 aspect-[16/9]" : "md:col-span-1 aspect-square"
                                }`}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className="text-accent font-medium mb-2 block">{project.category}</span>
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-2xl md:text-3xl font-display font-bold text-white">{project.title}</h3>
                                        <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-black">
                                            <ArrowUpRight size={20} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
