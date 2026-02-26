"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Shield, Truck, Wrench, Clock, Star, HeartHandshake } from "lucide-react";
import { FEATURES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
    Shield,
    Truck,
    Wrench,
    Clock,
    Star,
    HeartHandshake,
};

const sectionVars: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVars: Variants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.55, ease: "easeOut" },
    },
};

export default function FeaturesSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            id="features"
            ref={ref}
            className="relative section-padding bg-brand-950 overflow-hidden"
        >
            {/* Background accents */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
            <div className="absolute top-0 left-1/4 w-[300px] h-[300px] rounded-full bg-orange-500/5 blur-[80px] pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
                        ✦ لماذا Furnishing Solutions؟
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                        مزايا تجعلنا{" "}
                        <span className="gradient-text">الخيار الأول</span>
                    </h2>
                    <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
                        نلتزم بتقديم أفضل تجربة ممكنة لعملائنا في كل مرحلة من مراحل الخدمة، من التخطيط إلى التنفيذ
                    </p>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={sectionVars}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {FEATURES.map((feature, i) => {
                        const Icon = iconMap[feature.icon];
                        const isHighlighted = i === 0;
                        return (
                            <motion.div
                                key={feature.title}
                                variants={cardVars}
                                whileHover={{ y: -10 }}
                                className={`relative group rounded-[2.5rem] p-10 transition-all duration-500 cursor-default shadow-2xl ${isHighlighted
                                    ? "bg-gradient-to-br from-orange-500 to-orange-600 border border-orange-400/20"
                                    : "glass-card hover:border-orange-500/30 shadow-black/20"
                                    }`}
                            >
                                {isHighlighted && (
                                    <div className="absolute -top-4 right-8">
                                        <span className="bg-white text-orange-600 text-[10px] font-black px-4 py-1.5 rounded-full shadow-xl uppercase tracking-widest">
                                            الأكثر تميزاً
                                        </span>
                                    </div>
                                )}

                                <div className="flex flex-col gap-8 relative z-10">
                                    <div
                                        className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-6 ${isHighlighted ? "bg-white/20" : "bg-orange-500/10"
                                            }`}
                                    >
                                        {Icon && (
                                            <Icon
                                                size={30}
                                                className={
                                                    isHighlighted ? "text-white" : "text-orange-500"
                                                }
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className={`text-xl font-black mb-3 ${isHighlighted ? "text-white" : "text-white"}`}>
                                            {feature.title}
                                        </h3>
                                        <p className={`text-sm leading-relaxed font-medium ${isHighlighted ? "text-white/80" : "text-gray-400"}`}>
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Subtle number */}
                                <div className={`absolute bottom-8 left-8 text-7xl font-black select-none ${isHighlighted ? "text-white/10" : "text-white/5"}`}>
                                    {String(i + 1).padStart(2, "0")}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Bottom CTA banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5, duration: 0.7 }}
                    className="mt-20 bg-gradient-to-br from-brand-900 via-brand-500 to-orange-500/20 rounded-[3rem] p-12 text-center border border-white/5 relative overflow-hidden shadow-3xl"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                    <div className="relative z-10">
                        <h3 className="text-white text-3xl font-black mb-4">
                            جاهز لتجهيز مكتبك؟
                        </h3>
                        <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg font-medium opacity-90">
                            تواصل معنا الآن واحصل على استشارة مجانية وعرض سعر مخصص خلال 24 ساعة فقط
                        </p>
                        <button
                            onClick={() =>
                                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="px-12 py-5 rounded-2xl bg-orange-500 text-white font-black text-lg hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30 active:scale-95"
                        >
                            اطلب استشارة مجانية الآن
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

