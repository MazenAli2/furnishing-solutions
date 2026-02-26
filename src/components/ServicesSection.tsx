"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Sofa, ShoppingCart, Palette, Monitor, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
    Sofa,
    ShoppingCart,
    Palette,
    Monitor,
};

const sectionVars: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVars: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

export default function ServicesSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            id="services"
            ref={ref}
            className="relative section-padding bg-brand-950 overflow-hidden"
        >
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-orange-500/5 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-orange-500 text-sm font-bold tracking-widest uppercase mb-3 text-shadow-sm">
                        ✦ خدماتنا
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                        كل ما تحتاجه لـ{" "}
                        <span className="gradient-text">مكتبك المثالي</span>
                    </h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
                        نوفر حلولاً متكاملة لتجهيز بيئة عملك بأفضل المنتجات والخدمات التي تجمع بين الجمال والوظيفة
                    </p>
                </motion.div>

                {/* Grid */}
                <motion.div
                    variants={sectionVars}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {SERVICES.map((service, i) => {
                        const Icon = iconMap[service.icon];
                        const isPrimary = i % 2 === 0;
                        return (
                            <motion.div
                                key={service.id}
                                variants={cardVars}
                                whileHover={{
                                    y: -12,
                                    borderColor: "rgba(255,124,48,0.3)",
                                }}
                                className="group relative glass-card rounded-[2.5rem] p-8 flex flex-col gap-6 cursor-default transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/10"
                            >
                                {/* Icon Overlay */}
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    {Icon && <Icon size={80} className="text-white" />}
                                </div>

                                {/* Icon */}
                                <div className="w-16 h-16 rounded-[1.25rem] bg-orange-500/10 flex items-center justify-center transition-all duration-500 group-hover:bg-orange-500 group-hover:rotate-6 group-hover:scale-110">
                                    {Icon && (
                                        <Icon
                                            size={28}
                                            className="text-orange-500 group-hover:text-white transition-colors duration-500"
                                        />
                                    )}
                                </div>

                                <div className="space-y-4 flex-1 relative z-10">
                                    <h3 className="text-xl font-black text-white leading-tight">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm font-medium leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Features list */}
                                <ul className="space-y-3 pt-2">
                                    {service.features.map((f) => (
                                        <li
                                            key={f}
                                            className="flex items-center gap-3 text-sm font-bold text-gray-300"
                                        >
                                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                {/* Hover CTA */}
                                <div className="pt-4 transition-all duration-500 group-hover:pt-2">
                                    <button
                                        onClick={() =>
                                            document
                                                .querySelector("#contact")
                                                ?.scrollIntoView({ behavior: "smooth" })
                                        }
                                        className="w-full py-4 rounded-2xl text-sm font-black transition-all bg-white/5 text-white hover:bg-orange-500 hover:shadow-xl hover:shadow-orange-500/20 active:scale-95"
                                    >
                                        احصل على التفاصيل
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

