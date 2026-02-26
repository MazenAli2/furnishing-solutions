"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { ExternalLink, Search } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import Image from "next/image";

const sectionVars: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVars: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

export default function ProjectsSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="projects"
            ref={ref}
            className="relative section-padding bg-brand-950 overflow-hidden"
        >
            {/* Background accents */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
                        ✦ معرض الأعمال
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                        مشاريع نعتز بـ{" "}
                        <span className="gradient-text">تنفيذها</span>
                    </h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-base">
                        نفخر بوضع بصمتنا في كبرى الشركات والمشاريع المتميزة في جميع أنحاء المملكة وحول العالم.
                    </p>
                </motion.div>

                {/* Gallery Grid */}
                <motion.div
                    variants={sectionVars}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {PROJECTS.map((project) => (
                        <motion.div
                            key={project.id}
                            variants={cardVars}
                            className="group relative h-[450px] rounded-[3rem] overflow-hidden border border-white/5 bg-brand-900 cursor-pointer shadow-2xl"
                        >
                            {/* Image Container */}
                            <div className="relative w-full h-full">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:blur-[2px]"
                                />

                                {/* Gradient Overlay (Initial) */}
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/20 to-transparent opacity-80" />

                                {/* Content Overlay (Hover) */}
                                <div className="absolute inset-0 bg-brand-500/60 backdrop-blur-[4px] opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center p-8 text-center">
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        className="w-16 h-16 rounded-full bg-orange-500 text-white flex items-center justify-center mb-6 shadow-xl shadow-orange-500/40"
                                    >
                                        <Search size={28} />
                                    </motion.div>
                                </div>

                                {/* Text Content (Static/Bottom) */}
                                <div className="absolute inset-x-0 bottom-0 p-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex flex-col gap-3">
                                        <span className="inline-block self-start px-4 py-1.5 rounded-full bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest">
                                            {project.category}
                                        </span>
                                        <h3 className="text-2xl font-black text-white line-clamp-2 leading-tight">
                                            {project.title}
                                        </h3>
                                        <p className="text-orange-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            {project.titleEn}
                                        </p>
                                    </div>
                                </div>

                                {/* Decoration */}
                                <div className="absolute top-8 left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                                        <ExternalLink className="text-white w-6 h-6" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

