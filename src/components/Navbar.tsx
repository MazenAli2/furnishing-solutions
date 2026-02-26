"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { href: "#about", label: "من نحن" },
    { href: "#services", label: "خدماتنا" },
    { href: "#projects", label: "مشاريعنا" },
    { href: "#features", label: "مميزاتنا" },
    { href: "#faq", label: "الأسئلة الشائعة" },
    { href: "#contact", label: "تواصل معنا" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-brand-950/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
                    : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 py-2">

                        {/* Logo */}
                        <motion.a
                            href="#"
                            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="flex items-center shrink-0"
                        >
                            <img
                                src="/assets/logo.svg"
                                alt="Furnishing Solutions"
                                className="h-14 sm:h-16 w-auto object-contain"
                                style={{ maxWidth: "220px" }}
                            />
                        </motion.a>

                        {/* Desktop Nav - [تعديل] تحسين الـ Spacing لتفادي تداخل العناصر */}
                        <nav className="hidden xl:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                                    className="relative px-3 py-2 text-[14px] xl:text-[15px] font-bold text-gray-200 hover:text-orange-500 transition-colors group whitespace-nowrap"
                                >
                                    {link.label}
                                    <span className="absolute bottom-0 right-3 left-3 h-0.5 bg-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-300 rounded-full" />
                                </a>
                            ))}
                        </nav>

                        {/* CTA + Mobile Toggle */}
                        <div className="flex items-center gap-3 shrink-0">
                            <a
                                href="#contact"
                                onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                                className="hidden md:inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 text-white text-sm font-black hover:bg-orange-600 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-1"
                            >
                                احصل على عرض سعر
                            </a>
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="lg:hidden p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
                                aria-label="القائمة"
                            >
                                {mobileOpen ? <X size={26} /> : <Menu size={26} />}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed top-24 inset-x-0 z-40 bg-brand-950/98 backdrop-blur-2xl border-b border-white/10 lg:hidden shadow-2xl overflow-hidden"
                    >
                        <div className="px-6 py-8 space-y-2 max-w-7xl mx-auto">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="block py-4 px-5 rounded-2xl text-lg font-bold text-white hover:bg-orange-500/10 hover:text-orange-500 transition-all"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <div className="pt-4">
                                <a
                                    href="#contact"
                                    onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                                    className="flex items-center justify-center w-full py-4 rounded-2xl bg-orange-500 text-white font-black text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/30"
                                >
                                    احصل على عرض سعر
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}