"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/data";

export default function FAQSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="faq" ref={ref} className="relative section-padding bg-brand-950 overflow-hidden">
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
                        ✦ الأسئلة الشائعة
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                        لديك{" "}
                        <span className="gradient-text">تساؤلات؟</span>
                    </h2>
                    <p className="text-gray-400 mt-4 text-lg">
                        رّتبنا لك أكثر الأسئلة شيوعاً حول خدماتنا وكيفية البدء معنا
                    </p>
                </motion.div>

                {/* Accordion */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2, duration: 0.7 }}
                >
                    <Accordion.Root type="single" collapsible className="space-y-4">
                        {FAQS.map((faq, i) => (
                            <Accordion.Item
                                key={i}
                                value={`faq-${i}`}
                                className="glass-card rounded-[1.5rem] overflow-hidden border border-white/5 data-[state=open]:border-orange-500/30 transition-all duration-300"
                            >
                                <Accordion.Header>
                                    <Accordion.Trigger className="w-full flex items-center justify-between gap-4 p-6 text-right text-white text-lg font-black hover:text-orange-500 transition-colors group">
                                        <span className="flex items-center gap-4">
                                            <span className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 text-sm font-black flex items-center justify-center flex-shrink-0 group-data-[state=open]:bg-orange-500 group-data-[state=open]:text-white transition-all">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            {faq.question}
                                        </span>
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-data-[state=open]:bg-orange-500/20 transition-all">
                                            <ChevronDown
                                                size={20}
                                                className="text-orange-500 transition-transform duration-500 group-data-[state=open]:rotate-180"
                                            />
                                        </div>
                                    </Accordion.Trigger>
                                </Accordion.Header>
                                <Accordion.Content className="overflow-hidden data-[state=open]:animate-[slideDown_0.3s_ease] data-[state=closed]:animate-[slideUp_0.3s_ease]">
                                    <div className="px-6 pb-6 text-gray-400 text-base leading-relaxed border-t border-white/5 pt-6 mx-6">
                                        {faq.answer}
                                    </div>
                                </Accordion.Content>
                            </Accordion.Item>
                        ))}
                    </Accordion.Root>
                </motion.div>

                {/* Bottom note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6 }}
                    className="text-center text-gray-500 text-base mt-10 font-medium"
                >
                    لم تجد إجابتك؟{" "}
                    <button
                        onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                        className="text-orange-500 hover:text-orange-400 font-black underline underline-offset-4 transition-colors"
                    >
                        تواصل معنا مباشرة
                    </button>
                </motion.p>
            </div>
        </section>
    );
}

