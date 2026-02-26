"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { Target, Eye, Heart, Shield, Zap, Award, Rocket, Star } from "lucide-react";
import { VALUES } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
    Shield,
    Zap,
    Award,
    Rocket,
    Star,
};

const sectionVars: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: "easeOut" },
    },
};

const missionCards = [
    {
        Icon: Target,
        title: "مهمتنا",
        body: "توفير حلول أثاث مكتبي متكاملة بأسعار تنافسية وجودة لا تُقبل بالمصالحة.",
    },
    {
        Icon: Eye,
        title: "رؤيتنا",
        body: "أن نكون الخيار الأول في المملكة العربية السعودية لتجهيز بيئات العمل الاحترافية.",
    },
    {
        Icon: Heart,
        title: "قيمنا",
        body: "الموثوقية والمرونة والنزاهة في كل خطوة من خطوات عملنا مع عملائنا.",
    },
    {
        Icon: Shield,
        title: "التزامنا",
        body: "ضمان شامل لمدة سنتين وخدمة ما بعد البيع لراحة بالك الكاملة.",
    },
];

export default function AboutSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section
            id="about"
            ref={ref}
            className="relative section-padding bg-brand-950 overflow-hidden"
        >
            {/* bg accents */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={sectionVars}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
                >
                    {/* Left: Text */}
                    <div className="space-y-6">
                        <motion.span
                            variants={fadeUp}
                            className="inline-block text-orange-500 text-sm font-bold tracking-widest uppercase"
                        >
                            ✦ من نحن
                        </motion.span>
                        <motion.h2
                            variants={fadeUp}
                            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight"
                        >
                            <span className="gradient-text">متخصصون</span> في تجهيز مساحات العمل
                            <br />
                            وبيع وتأجير الأثاث المكتبي:
                        </motion.h2>

                        <motion.ul
                            variants={sectionVars}
                            className="space-y-4 pt-2"
                        >
                            {[
                                "مكاتب بجميع المقاسات.",
                                "كراسي دعمة للظهر.",
                                "تصميمات تناسب الشركات والمستشفيات.",
                                "جودة عالية وأسعار تنافسية"
                            ].map((item, idx) => (
                                <motion.li
                                    key={idx}
                                    variants={fadeUp}
                                    className="flex items-center gap-3 text-gray-300 text-lg group"
                                >
                                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0 group-hover:bg-orange-500 transition-colors">
                                        <Star size={12} className="text-orange-500 group-hover:text-white" />
                                    </div>
                                    {item}
                                </motion.li>
                            ))}
                        </motion.ul>

                        {/* Values chips */}
                        <motion.div
                            variants={fadeUp}
                            className="flex flex-wrap gap-3 pt-2"
                        >
                            {VALUES.map((v) => {
                                const Icon = iconMap[v.icon];
                                return (
                                    <span
                                        key={v.title}
                                        className="flex items-center gap-2 glass-card px-5 py-2.5 rounded-full text-sm font-bold text-white border border-white/5 hover:border-orange-500/30 transition-all cursor-default"
                                    >
                                        {Icon && <Icon size={16} className="text-orange-500" />}
                                        {v.title}
                                    </span>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* Right: Cards */}
                    <motion.div
                        variants={sectionVars}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    >
                        {missionCards.map(({ Icon, title, body }) => (
                            <motion.div
                                key={title}
                                variants={fadeUp}
                                whileHover={{ scale: 1.03 }}
                                className="glass-card rounded-[2rem] p-8 flex flex-col gap-5 cursor-default group"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-500">
                                    <Icon size={24} className="text-orange-500 group-hover:text-white transition-colors duration-500" />
                                </div>
                                <h3 className="font-black text-white text-xl leading-none">{title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{body}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

