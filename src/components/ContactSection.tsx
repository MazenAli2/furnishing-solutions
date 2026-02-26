"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import * as Toast from "@radix-ui/react-toast";
import { COMPANY } from "@/lib/data";

type ToastType = "success" | "error" | null;

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastType>(null);
  const [toastOpen, setToastOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // بناء رسالة واتساب من بيانات النموذج
    const messageText = [
      `🪑 *طلب جديد من موقع Furnishing Solutions*`,
      ``,
      `👤 *الاسم:* ${form.name}`,
      `🏢 *الشركة:* ${form.company}`,
      `📞 *الهاتف:* ${form.phone}`,
      `📧 *البريد:* ${form.email}`,
      ``,
      `📝 *تفاصيل الطلب:*`,
      form.message,
    ].join("\n");

    // [تعديل 5]: الرقم اللي هيستلم بيانات الفورم
    const formSubmitNumber = "201130799219";
    const whatsappUrl = `https://wa.me/${formSubmitNumber}?text=${encodeURIComponent(messageText)}`;

    // فتح واتساب في تاب جديد (Opening) في المتصفح
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setLoading(false);
    setToast("success");
    setToastOpen(true);
    setForm({ name: "", company: "", phone: "", email: "", message: "" });
  };

  // [تعديل 1، 2، 3]: تحديث بيانات التواصل
  const contactInfo = [
    {
      Icon: Phone,
      label: "الهاتف",
      value: "01004277367",
      href: "tel:01004277367",
    },
    {
      Icon: Mail,
      label: "البريد الإلكتروني",
      value: "https://wwwfs-eg.org",
      href: "https://wwwfs-eg.org",
    },
    {
      Icon: MapPin,
      label: "العنوان",
      value: "34 Al Banafseg 7 - Al Sadat Axis, New Cairo",
      href: "#",
    },
  ];

  return (
    <Toast.Provider swipeDirection="left">
      <section
        id="contact"
        ref={ref}
        className="relative section-padding bg-brand-950 overflow-hidden"
      >
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="inline-block text-orange-500 text-sm font-bold tracking-widest uppercase mb-3">
              ✦ تواصل معنا
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
              ابدأ <span className="gradient-text">مشروعك</span> اليوم
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
              فريقنا المتخصص جاهز للإجابة على جميع استفساراتك وتقديم عرض سعر
              مخصص يلبي طموحاتك خلال 24 ساعة فقط
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="lg:col-span-2 space-y-6"
            >
              {contactInfo.map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-5 glass-card rounded-[2rem] p-6 hover:border-orange-500/40 transition-all hover:-translate-y-1.5 shadow-xl shadow-black/20"
                >
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                    <Icon
                      size={24}
                      className="group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div>
                    <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">
                      {label}
                    </p>
                    <p className="text-white font-black text-base">{value}</p>
                  </div>
                </a>
              ))}

              {/* WhatsApp CTA Card */}
              <div className="bg-gradient-to-br from-brand-900 to-brand-800 rounded-[2rem] p-8 text-center border border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl rounded-full" />
                <p className="text-white font-black text-xl mb-2">
                  تفضّل التواصل الفوري؟
                </p>
                <p className="text-gray-400 text-sm mb-8 font-medium">
                  تحدث معنا مباشرة على واتساب واحصل على رد سريع
                </p>
                <a
                  // [تعديل 4]: زر واتساب المباشر يراسل هذا الرقم
                  href={`https://wa.me/201130799219`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-[#25D366] text-white font-black text-base hover:shadow-2xl hover:shadow-[#25D366]/20 transition-all active:scale-95"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  واتساب الآن
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="lg:col-span-3"
            >
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-[2.5rem] p-10 space-y-6 shadow-3xl shadow-black/30 border-white/5"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-300 mr-1">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="محمد أحمد"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-300 mr-1">
                      اسم الشركة
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="شركة العمل"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all text-sm font-medium"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-300 mr-1">
                      رقم الهاتف
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+966 5X XXX XXXX"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-black text-gray-300 mr-1">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@company.com"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all text-sm font-medium"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-black text-gray-300 mr-1">
                    تفاصيل الطلب
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="أخبرنا عن مكتبك واحتياجاتك من الأثاث والتجهيزات..."
                    required
                    rows={6}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:bg-orange-500/5 transition-all text-sm font-medium resize-none uppercase"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-orange-500 text-white font-black text-lg hover:bg-orange-600 transition-all duration-300 shadow-2xl shadow-orange-500/30 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 size={24} className="animate-spin" />
                      جارٍ الإرسال...
                    </>
                  ) : (
                    <>
                      <Send size={22} className="-rotate-12" />
                      تأكيد وإرسال الطلب
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Toast.Root
        open={toastOpen}
        onOpenChange={setToastOpen}
        duration={5000}
        className={`fixed bottom-10 left-6 z-[100] flex items-center gap-4 px-6 py-5 rounded-[1.5rem] text-white shadow-3xl border transition-all ${
          toast === "success"
            ? "bg-brand-900 border-orange-500/30"
            : "bg-brand-900 border-red-500/30"
        }`}
      >
        <Toast.Description className="flex items-center gap-4">
          {toast === "success" ? (
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
              <CheckCircle2 size={24} className="text-orange-500" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertCircle size={24} className="text-red-500" />
            </div>
          )}
          <div>
            <p className="font-black text-base leading-none mb-1">
              {toast === "success" ? "تم الإرسال بنجاح! ✅" : "حدث خطأ ما"}
            </p>
            <p className="text-gray-400 text-sm font-medium">
              {toast === "success"
                ? "سيتواصل معك فريقنا المختص خلال 24 ساعة"
                : "يرجى المحاولة مرة أخرى لاحقاً"}
            </p>
          </div>
        </Toast.Description>
        <Toast.Close className="text-gray-500 hover:text-white mr-4 transition-colors">
          ✕
        </Toast.Close>
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  );
}
