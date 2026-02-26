"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CLIENTS } from "@/lib/data";

export default function ClientsSection() {
    // Duplicate clients to create a seamless infinite loop
    const doubledClients = [...CLIENTS, ...CLIENTS];

    return (
        <section className="py-24 bg-[#0a0f0d] overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                        شركاء <span className="gradient-text">النجاح</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        نفخر بثقة كبرى الشركات والمؤسسات المحلية والعالمية في حلولنا المكتبية المتكاملة
                    </p>
                </motion.div>
            </div>

            <div className="relative flex items-center" dir="ltr">
                {/* Gradient Overlays - Adjusted for LTR flow but visually same */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0f0d] to-transparent z-10 hidden md:block" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0f0d] to-transparent z-10 hidden md:block" />

                <motion.div
                    className="flex whitespace-nowrap gap-12 sm:gap-20 items-center w-max"
                    initial={{ x: 0 }}
                    animate={{
                        x: ["0%", "-33.3333%"],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 40,
                            ease: "linear",
                        },
                    }}
                >
                    {/* Triple the items to ensure zero gaps on any screen size */}
                    {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, index) => (
                        <div
                            key={`${client.name}-${index}`}
                            className="flex-shrink-0 flex flex-col items-center group cursor-pointer"
                        >
                            <div className="relative w-32 h-20 sm:w-44 sm:h-28 grayscale opacity-50 contrast-125 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                                <Image
                                    src={client.logo}
                                    alt={client.nameAr}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 640px) 128px, 176px"
                                />
                            </div>
                            <span className="mt-4 text-gray-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {client.nameAr}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
