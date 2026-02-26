"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Twitter, ArrowUp } from "lucide-react";
import { COMPANY } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // [تعديل 1]: بيانات التواصل الجديدة
  const contactLinks = [
    { label: "+20 113 079 9219", href: "tel:01004277367" },
    { label: "https://wwwfs-eg.org", href: "https://wwwfs-eg.org" },
    { label: "34 Al Banafseg 7 - Al Sadat Axis, New Cairo", href: "#contact" },
  ];

  // [تعديل 2]: ربط لينكات الشركة بالأقسام (ID)
  const companyLinks = [
    { name: "من نحن", id: "#about" },
    { name: "مميزاتنا", id: "#features" },
    { name: "عملاؤنا", id: "#clients" },
    { name: "الأسئلة الشائعة", id: "#faq" },
  ];

  const socials = [
    {
      Icon: Instagram,
      href: COMPANY.socialMedia.instagram,
      label: "Instagram",
    },
    { Icon: Linkedin, href: COMPANY.socialMedia.linkedin, label: "LinkedIn" },
    { Icon: Twitter, href: COMPANY.socialMedia.twitter, label: "Twitter" },
  ];

  return (
    <footer className="relative bg-brand-950 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="space-y-6 lg:col-span-1">
            <div className="flex items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo.svg"
                alt="Furnishing Solutions"
                className="h-16 w-auto object-contain"
                style={{ maxWidth: "240px" }}
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              {COMPANY.description}
            </p>
            <div className="flex gap-4">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-orange-500/20 flex items-center justify-center text-gray-400 hover:text-orange-500 transition-all duration-300 border border-white/5 hover:border-orange-500/30"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-6">
            <h4 className="text-white font-black text-sm uppercase tracking-widest">
              الخدمات
            </h4>
            <ul className="space-y-3">
              {[
                "تأجير الأثاث",
                "بيع الأثاث",
                "تصاميم مخصصة",
                "الأجهزة المكتبية",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-orange-500 text-sm font-medium transition-colors inline-block"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column - [تعديل الربط هنا] */}
          <div className="space-y-6">
            <h4 className="text-white font-black text-sm uppercase tracking-widest">
              الشركة
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.id}
                    className="text-gray-400 hover:text-orange-500 text-sm font-medium transition-colors inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column - [تعديل البيانات هنا] */}
          <div className="space-y-6">
            <h4 className="text-white font-black text-sm uppercase tracking-widest">
              التواصل
            </h4>
            <ul className="space-y-3">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-orange-500 text-sm font-medium transition-colors inline-block break-all"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-sm font-medium">
            © {new Date().getFullYear()} Furnishing Solutions — جميع الحقوق
            محفوظة
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-gray-600 hover:text-orange-500 text-xs font-bold transition-colors"
            >
              سياسة الخصوصية
            </a>
            <span className="text-gray-800">/</span>
            <a
              href="#"
              className="text-gray-600 hover:text-orange-500 text-xs font-bold transition-colors"
            >
              الشروط والأحكام
            </a>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.15, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300"
            >
              <ArrowUp size={20} strokeWidth={3} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
