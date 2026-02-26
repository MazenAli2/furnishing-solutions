"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { HERO_SLIDES, STATS } from "@/lib/data";

const AUTOPLAY_INTERVAL = 5500;

const slideVariants = {
    enter: (dir: number) => ({
        x: dir > 0 ? "100%" : "-100%",
        opacity: 0,
        scale: 1.05,
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1,
        transition: { duration: 0.85, ease: [0.32, 0.72, 0, 1] },
    },
    exit: (dir: number) => ({
        x: dir > 0 ? "-100%" : "100%",
        opacity: 0,
        scale: 0.97,
        transition: { duration: 0.7, ease: [0.32, 0.72, 0, 1] },
    }),
};

const imageVariants = {
    enter: (dir: number) => ({
        x: dir > 0 ? "8%" : "-8%",
        scale: 1.12,
    }),
    center: {
        x: 0,
        scale: 1.05,
        transition: { duration: 6, ease: "linear" as const },
    },
    exit: {
        scale: 1.08,
        transition: { duration: 0.7 },
    },
};


const contentVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.12 + 0.3, duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    }),
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function HeroSection() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isPaused, setIsPaused] = useState(false);
    const [progress, setProgress] = useState(0);

    const paginate = useCallback(
        (newDir: number) => {
            setDirection(newDir);
            setCurrent((prev) => (prev + newDir + HERO_SLIDES.length) % HERO_SLIDES.length);
            setProgress(0);
        },
        []
    );

    // Auto-play + progress bar
    useEffect(() => {
        if (isPaused) return;
        const step = 100 / (AUTOPLAY_INTERVAL / 50);
        const interval = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) {
                    paginate(1);
                    return 0;
                }
                return p + step;
            });
        }, 50);
        return () => clearInterval(interval);
    }, [isPaused, current, paginate]);

    const slide = HERO_SLIDES[current];

    return (
        <section
            id="hero"
            className="relative w-full h-screen min-h-[620px] max-h-[1000px] overflow-hidden bg-brand-950"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* ─── Slide Images ─── */}
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                <motion.div
                    key={`img-${current}`}
                    custom={direction}
                    variants={imageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 w-full h-full"
                >
                    <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover"
                        loading="eager"
                    />
                    {/* Layered overlays for depth */}
                    <div className="absolute inset-0 bg-gradient-to-l from-brand-950/95 via-brand-950/60 to-brand-950/20" />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/30" />
                    {/* Noise texture for richness */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
                </motion.div>
            </AnimatePresence>

            {/* ─── Decorative Orange accent line ─── */}
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-orange-500 via-orange-400/60 to-transparent z-20" />

            {/* ─── Main Content ─── */}
            <div className="relative z-20 h-full flex flex-col">
                <div className="flex-1 flex items-center">
                    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                        <div className="max-w-2xl xl:max-w-3xl">
                            <AnimatePresence mode="wait">
                                <motion.div key={`content-${current}`} className="space-y-6 sm:space-y-8">
                                    {/* Slide counter + label */}
                                    <motion.div
                                        custom={0}
                                        variants={contentVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="flex items-center gap-4"
                                    >
                                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-black tracking-widest uppercase">
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                                            أثاث المكاتب الاحترافي
                                        </span>
                                        <span className="text-white/30 text-sm font-mono tabular-nums">
                                            {String(current + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
                                        </span>
                                    </motion.div>

                                    {/* Main Headline */}
                                    <motion.h1
                                        custom={1}
                                        variants={contentVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.1] tracking-tight"
                                    >
                                        {slide.title.split("..").map((part, i, arr) =>
                                            i < arr.length - 1 ? (
                                                <span key={i}>
                                                    {part}
                                                    <span className="text-orange-500">..</span>
                                                </span>
                                            ) : (
                                                <span key={i}>{part}</span>
                                            )
                                        )}
                                    </motion.h1>

                                    {/* Subtitle */}
                                    <motion.p
                                        custom={2}
                                        variants={contentVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="text-gray-300 text-base sm:text-lg xl:text-xl max-w-xl leading-relaxed font-medium"
                                    >
                                        {slide.subtitle}
                                    </motion.p>

                                    {/* CTAs */}
                                    <motion.div
                                        custom={3}
                                        variants={contentVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        className="flex flex-wrap items-center gap-4 pt-2"
                                    >
                                        <button
                                            onClick={() =>
                                                document
                                                    .querySelector("#contact")
                                                    ?.scrollIntoView({ behavior: "smooth" })
                                            }
                                            className="group flex items-center gap-3 px-7 py-4 rounded-2xl bg-orange-500 text-white font-black text-sm sm:text-base shadow-2xl shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-500/50 active:scale-[0.97] transition-all duration-300"
                                        >
                                            {slide.cta}
                                            <ArrowLeft
                                                size={18}
                                                className="transition-transform duration-300 group-hover:-translate-x-1"
                                            />
                                        </button>
                                        <button
                                            onClick={() =>
                                                document
                                                    .querySelector("#projects")
                                                    ?.scrollIntoView({ behavior: "smooth" })
                                            }
                                            className="px-7 py-4 rounded-2xl border border-white/20 text-white/80 font-black text-sm sm:text-base hover:bg-white/10 hover:text-white hover:border-white/40 active:scale-[0.97] transition-all duration-300 backdrop-blur-sm"
                                        >
                                            استعرض أعمالنا
                                        </button>
                                    </motion.div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* ─── Stats Row ─── */}
                <div className="relative z-20 border-t border-white/10 backdrop-blur-md bg-brand-950/30">
                    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-x-reverse divide-white/10">
                            {STATS.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                                    className="py-5 px-6 text-center group hover:bg-white/5 transition-colors duration-300"
                                >
                                    <p className="text-2xl sm:text-3xl font-black text-orange-500 leading-none mb-1 group-hover:scale-110 transition-transform duration-300">
                                        {stat.value}
                                    </p>
                                    <p className="text-gray-400 text-xs sm:text-sm font-medium">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ─── Navigation Controls (Right side) ─── */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3 hidden lg:flex">
                <button
                    onClick={() => paginate(-1)}
                    aria-label="السابق"
                    className="group w-11 h-11 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 shadow-lg"
                >
                    <ChevronLeft size={20} className="group-hover:scale-110 transition-transform" />
                </button>
                <button
                    onClick={() => paginate(1)}
                    aria-label="التالي"
                    className="group w-11 h-11 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 shadow-lg"
                >
                    <ChevronRight size={20} className="group-hover:scale-110 transition-transform" />
                </button>
            </div>

            {/* ─── Dot Navigation (Bottom Right) ─── */}
            <div className="absolute bottom-24 left-6 lg:left-auto lg:right-10 z-30 flex items-center gap-2 lg:flex-col lg:gap-3">
                {HERO_SLIDES.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            setDirection(i > current ? 1 : -1);
                            setCurrent(i);
                            setProgress(0);
                        }}
                        aria-label={`الانتقال إلى الشريحة ${i + 1}`}
                        className="relative group focus:outline-none"
                    >
                        {/* Active indicator with progress */}
                        {i === current ? (
                            <span className="relative flex items-center justify-center w-10 h-2.5 rounded-full bg-white/20">
                                <span
                                    className="absolute inset-y-0 right-0 bg-orange-500 rounded-full transition-none"
                                    style={{ width: `${progress}%` }}
                                />
                            </span>
                        ) : (
                            <span className="block w-2.5 h-2.5 rounded-full bg-white/30 hover:bg-white/70 transition-colors" />
                        )}
                    </button>
                ))}
            </div>

            {/* ─── Scroll hint ─── */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 hidden sm:flex"
            >
                <span className="text-white/30 text-[10px] font-black uppercase tracking-widest">مرر للأسفل</span>
                <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
            </motion.div>
        </section>
    );
}
