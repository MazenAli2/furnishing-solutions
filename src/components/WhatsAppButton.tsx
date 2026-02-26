"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/data";

export default function WhatsAppButton() {
    const handleClick = () => {
        window.open(
            `https://wa.me/201130799219?text=${encodeURIComponent(
                "مرحباً، أود الاستفسار عن خدماتكم في مجال الأثاث المكتبي"
            )}`,
            "_blank"
        );
    };

    return (
        <motion.button
            onClick={handleClick}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#25D366] text-white shadow-2xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-shadow"
            aria-label="تواصل عبر واتساب"
        >
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-20" />
            <MessageCircle size={22} className="relative z-10 flex-shrink-0" />
            <span className="relative z-10 text-sm font-semibold whitespace-nowrap">واتساب</span>
        </motion.button>
    );
}
