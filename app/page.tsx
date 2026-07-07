"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  MapPin,
  Phone,
  Clock,
  Check,
  Coffee,
  Palette,
  Sparkles,
  Wind,
  Leaf,
  MessageCircle,
  Camera,
  ChevronDown,
  Menu,
  X,
  Scissors,
  Award,
  Gem,
  MapPinned,
} from "lucide-react";

type Lang = "en" | "ar";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: { staggerChildren: 0.1 },
  },
  viewport: { once: true, margin: "-80px" },
};

const staggerItem = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

const floatAnimation = {
  animate: { y: [0, -10, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [isRTL, setIsRTL] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    const saved = localStorage.getItem("salon-relook-lang") as Lang | null;
    const browser = navigator.language.startsWith("ar") ? "ar" : "en";
    const initial = saved || browser;
    setLang(initial);
    setIsRTL(initial === "ar");
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  const toggleLang = () => {
    const next = lang === "en" ? "ar" : "en";
    setLang(next);
    setIsRTL(next === "ar");
    localStorage.setItem("salon-relook-lang", next);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => {
      setFormStatus("sent");
      setTimeout(() => {
        setFormStatus("idle");
        (e.target as HTMLFormElement).reset();
      }, 3000);
    }, 1500);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: "Salon Relook",
    "name:ar": "صالون ريلوك",
    image: "https://salonrelook.com/og-image.jpg",
    "@id": "https://salonrelook.com",
    url: "https://salonrelook.com",
    telephone: "+966-50-488-8945",
    priceRange: "$$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Yahya al mushairyqui, Al Andalus, Al Khayat Center 2",
      addressLocality: "Jeddah",
      addressRegion: "Makkah",
      postalCode: "23321",
      addressCountry: "SA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.5433,
      longitude: 39.1728,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "13:00",
        closes: "22:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      reviewCount: "1822",
      bestRating: "5",
      worstRating: "1",
    },
    servesCuisine: "Hair Care & Beauty",
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Ownership",
        value: "Women-owned",
      },
    ],
  };

  return (
    <div dir={isRTL ? "rtl" : "ltr"} lang={lang} className="bg-[#FAF7F2] text-[#2C1810] font-sans antialiased overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[rgba(250,247,242,0.85)] backdrop-blur-[20px] saturate-[180%] shadow-[0_4px_20px_rgba(44,24,16,0.08)] border-b border-[#E8E0D8]"
            : "bg-[rgba(250,247,242,0.85)] backdrop-blur-[20px] saturate-[180%] border-b border-[#E8E0D8]"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 no-underline text-[#2C1810]">
            <div className="w-10 h-10 bg-gradient-to-br from-[#B76E79] to-[#8E4A55] rounded-xl flex items-center justify-center text-white text-xl font-bold">
              R
            </div>
            <span className={`text-2xl font-bold tracking-tight ${isRTL ? "hidden" : "block"}`}>Salon Relook</span>
            <span className={`text-2xl font-bold tracking-tight ${isRTL ? "block" : "hidden"}`}>صالون ريلوك</span>
          </a>

          <ul className="hidden lg:flex items-center gap-10 list-none">
            {[
              { en: "About", ar: "من نحن", href: "#about" },
              { en: "Services", ar: "خدماتنا", href: "#services" },
              { en: "Reviews", ar: "التقييمات", href: "#testimonials" },
              { en: "Location", ar: "الموقع", href: "#location" },
              { en: "Contact", ar: "تواصل معنا", href: "#contact" },
            ].map((item) => (
              <li key={item.en}>
                <a
                  href={item.href}
                  className="relative text-[#6B5B54] hover:text-[#2C1810] font-medium text-sm transition-all duration-400 after:content-[''] after:absolute after:bottom-[-4px] after:start-0 after:w-0 after:h-[2px] after:bg-[#B76E79] after:rounded-sm after:transition-all after:duration-400 hover:after:w-full"
                >
                  <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                  <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <div
              onClick={toggleLang}
              className="flex items-center gap-2 bg-white border border-[#E8E0D8] rounded-full px-2 py-1.5 cursor-pointer hover:border-[#B76E79] transition-all duration-400"
            >
              <button
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                  lang === "en" ? "bg-[#B76E79] text-white" : "text-[#9B8B84] bg-transparent"
                }`}
              >
                EN
              </button>
              <button
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                  lang === "ar" ? "bg-[#B76E79] text-white" : "text-[#9B8B84] bg-transparent"
                }`}
              >
                عربي
              </button>
            </div>

            <a
              href="tel:+966504888945"
              className="hidden lg:inline-flex bg-gradient-to-br from-[#B76E79] to-[#8E4A55] text-white px-7 py-3 rounded-full font-semibold text-sm shadow-[0_4px_15px_rgba(183,110,121,0.3)] hover:shadow-[0_8px_25px_rgba(183,110,121,0.4)] hover:-translate-y-0.5 transition-all duration-400 no-underline"
            >
              <span className={isRTL ? "hidden" : "inline"}>Book Now</span>
              <span className={isRTL ? "inline" : "hidden"}>احجزي الآن</span>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center bg-transparent border-none cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-6 h-6 text-[#2C1810]" /> : <Menu className="w-6 h-6 text-[#2C1810]" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: isRTL ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? "-100%" : "100%" }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 left-0 right-0 bottom-0 bg-[#FAF7F2] z-40 p-10 flex flex-col gap-6 lg:hidden"
          >
            {[
              { en: "About", ar: "من نحن", href: "#about" },
              { en: "Services", ar: "خدماتنا", href: "#services" },
              { en: "Reviews", ar: "التقييمات", href: "#testimonials" },
              { en: "Location", ar: "الموقع", href: "#location" },
              { en: "Contact", ar: "تواصل معنا", href: "#contact" },
            ].map((item) => (
              <a
                key={item.en}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xl font-semibold text-[#2C1810] no-underline py-3 border-b border-[#E8E0D8]"
              >
                <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
              </a>
            ))}
            <a
              href="tel:+966504888945"
              onClick={() => setMobileOpen(false)}
              className="bg-gradient-to-br from-[#B76E79] to-[#8E4A55] text-white px-7 py-4 rounded-full font-semibold text-center no-underline mt-4"
            >
              <span className={isRTL ? "hidden" : "inline"}>Book Now</span>
              <span className={isRTL ? "inline" : "hidden"}>احجزي الآن</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5EDE4] to-[#EDE4D8] -z-20" />
        <div
          className={`absolute -top-1/2 ${isRTL ? "left-[-20%]" : "right-[-20%]"} w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(183,110,121,0.08)_0%,transparent_70%)] rounded-full -z-10`}
        />
        <div className="absolute -bottom-[30%] -left-[10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(201,169,97,0.06)_0%,transparent_70%)] rounded-full -z-10" />

        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 bg-[rgba(183,110,121,0.1)] text-[#8E4A55] px-5 py-2 rounded-full text-sm font-semibold mb-6 border border-[rgba(183,110,121,0.15)]">
              <span className="flex text-[#C9A961]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C9A961]" />
                ))}
              </span>
              <span className={isRTL ? "hidden" : "inline"}>4.7 from 1,822+ Reviews</span>
              <span className={isRTL ? "inline" : "hidden"}>٤.٧ من أكثر من ١٨٢٢ تقييم</span>
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-tight mb-6">
              <span className={isRTL ? "hidden" : "block"}>
                Where Beauty Meets <span className="text-[#B76E79]">Artistry</span>
              </span>
              <span className={isRTL ? "block" : "hidden"}>
                حيث تلتقي الجمالية <span className="text-[#B76E79]">بالإبداع</span>
              </span>
            </h1>

            <p className="text-lg text-[#6B5B54] max-w-[520px] mb-10 leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>
                Jeddah&apos;s premier women-owned luxury hair salon. Expert coloring, highlights, collagen treatments & blow drying — crafted by artists like Madam Hosnaa and Hanaa.
              </span>
              <span className={isRTL ? "block" : "hidden"}>
                صالون الشعر الفاخر المملوك للنساء في جدة. صبغات احترافية، هايلايت، علاجات الكولاجين والتسريحات — بأيدي فنانات مثل مدام حسناء وهناء.
              </span>
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/966504888945"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-br from-[#B76E79] to-[#8E4A55] text-white px-9 py-4 rounded-full font-semibold shadow-[0_8px_30px_rgba(183,110,121,0.35)] hover:shadow-[0_12px_40px_rgba(183,110,121,0.45)] hover:-translate-y-1 transition-all duration-400 no-underline"
              >
                <span className={isRTL ? "hidden" : "inline"}>Book via WhatsApp</span>
                <span className={isRTL ? "inline" : "hidden"}>احجزي عبر الواتساب</span>
              </a>
              <a
                href="tel:+966504888945"
                className="inline-flex items-center gap-2 bg-white text-[#2C1810] px-9 py-4 rounded-full font-semibold border-2 border-[#E8E0D8] hover:border-[#B76E79] hover:text-[#B76E79] hover:-translate-y-1 transition-all duration-400 no-underline"
              >
                <span className={isRTL ? "hidden" : "inline"}>Call Now</span>
                <span className={isRTL ? "inline" : "hidden"}>اتصلي الآن</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-[#E8E0D8]">
              {[
                { icon: Award, en: "Women-Owned", enSub: "Business", ar: "مملوك", arSub: "للنساء" },
                { icon: Gem, en: "Premium", enSub: "Experience", ar: "تجربة", arSub: "فاخرة" },
                { icon: MapPin, en: "Al Andalus", enSub: "Jeddah", ar: "الأندلس", arSub: "جدة" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-white rounded-[10px] flex items-center justify-center shadow-[0_1px_2px_rgba(44,24,16,0.04)]">
                    <item.icon className="w-4 h-4 text-[#B76E79]" />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold text-[#2C1810]">
                      <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                    </div>
                    <div className="text-[#6B5B54]">
                      <span className={isRTL ? "hidden" : "inline"}>{item.enSub}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.arSub}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }} className="relative">
            <div className="relative rounded-[32px] overflow-hidden shadow-[0_24px_60px_rgba(44,24,16,0.16)] aspect-[4/5]">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(44,24,16,0.4)] z-10 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=1000&fit=crop"
                alt="Salon Relook - Luxury Hair Salon Interior"
                className="w-full h-full object-cover"
              />
            </div>

            <motion.div
              {...floatAnimation}
              className={`absolute bottom-[60px] ${isRTL ? "right-[-30px]" : "left-[-30px]"} bg-white p-4 rounded-2xl shadow-[0_12px_40px_rgba(44,24,16,0.12)] z-20`}
            >
              <div className="flex text-[#C9A961] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C9A961]" />
                ))}
              </div>
              <div className="text-sm text-[#6B5B54] font-medium">
                <span className={isRTL ? "hidden" : "block"}>
                  <strong className="text-[#2C1810] text-lg block">1,822+</strong>Happy Clients
                </span>
                <span className={isRTL ? "block" : "hidden"}>
                  <strong className="text-[#2C1810] text-lg block">١٨٢٢+</strong>عميلة سعيدة
                </span>
              </div>
            </motion.div>

            <motion.div
              {...floatAnimation}
              transition={{ ...floatAnimation.transition, delay: 1 }}
              className={`absolute top-[40px] ${isRTL ? "left-[-20px]" : "right-[-20px]"} bg-white p-4 rounded-2xl shadow-[0_12px_40px_rgba(44,24,16,0.12)] z-20`}
            >
              <div className="flex text-[#C9A961] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C9A961]" />
                ))}
              </div>
              <div className="text-sm text-[#6B5B54] font-medium">
                <span className={isRTL ? "hidden" : "block"}>
                  <strong className="text-[#2C1810] text-lg block">4.7/5</strong>Google Rating
                </span>
                <span className={isRTL ? "block" : "hidden"}>
                  <strong className="text-[#2C1810] text-lg block">٤.٧/٥</strong>تقييم جوجل
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-[#1A1A1A] text-white py-20">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                stars: true,
                number: "4.7",
                en: "Average Rating",
                ar: "متوسط التقييم",
              },
              {
                number: "1,822+",
                en: "Google Reviews",
                ar: "تقييمات جوجل",
              },
              {
                number: "500+",
                en: "Hair Dye Clients",
                ar: "عميلات صبغة",
              },
              {
                number: "10+",
                en: "Years of Excellence",
                ar: "سنوات من التميز",
              },
            ].map((item, i) => (
              <motion.div key={i} variants={staggerItem} className="text-center p-6">
                {item.stars && (
                  <div className="flex justify-center text-[#C9A961] mb-2">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-5 h-5 fill-[#C9A961]" />
                    ))}
                  </div>
                )}
                <div className="text-5xl font-bold bg-gradient-to-r from-[#C9A961] to-[#E8D5A3] bg-clip-text text-transparent leading-none mb-2">
                  {item.number}
                </div>
                <div className="text-[rgba(255,255,255,0.7)] font-medium">
                  <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                  <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div {...fadeInUp} className="relative">
              <div
                className={`absolute top-[30px] ${isRTL ? "right-[30px]" : "left-[30px]"} -bottom-[30px] ${
                  isRTL ? "-left-[30px]" : "-right-[30px]"
                } border-2 border-[#B76E79] rounded-[24px] opacity-30 -z-10`}
              />
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=900&fit=crop"
                alt="Salon Relook Team"
                className="w-full rounded-[24px] shadow-[0_12px_40px_rgba(44,24,16,0.12)]"
              />
            </motion.div>

            <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
              <div className="inline-block text-[#B76E79] font-semibold text-sm uppercase tracking-[2px] mb-4">
                <span className={isRTL ? "hidden" : "inline"}>Our Story</span>
                <span className={isRTL ? "inline" : "hidden"}>قصتنا</span>
              </div>
              <h3 className="text-[2rem] font-bold mb-6 leading-tight">
                <span className={isRTL ? "hidden" : "block"}>A Salon Built on Passion, Precision & Trust</span>
                <span className={isRTL ? "block" : "hidden"}>صالون بُني على الشغف، الدقة والثقة</span>
              </h3>
              <p className="text-[#6B5B54] text-[1.05rem] leading-[1.8] mb-5">
                <span className={isRTL ? "hidden" : "block"}>
                  Nestled in the heart of Al Andalus, Jeddah, Salon Relook is more than a hair salon — it is a sanctuary where transformation happens. As a proud women-owned business, we have spent over a decade perfecting the art of hair coloring, highlights, and restorative treatments.
                </span>
                <span className={isRTL ? "block" : "hidden"}>
                  في قلب حي الأندلس بجدة، صالون ريلوك ليس مجرد صالون شعر — بل هو ملاذ يحدث فيه التحول. كمؤسسة فاخرة مملوكة للنساء، أمضينا أكثر من عقد في إتقان فن الصبغات، الهايلايت، والعلاجات التجميلية.
                </span>
              </p>
              <p className="text-[#6B5B54] text-[1.05rem] leading-[1.8] mb-8">
                <span className={isRTL ? "hidden" : "block"}>
                  Our team, led by the legendary Madam Hosnaa — whose hands &quot;work like silk&quot; — and color specialist Hanaa, who achieves miracles even on the darkest hair, brings together artistry and technical mastery that keeps our clients returning, visit after visit.
                </span>
                <span className={isRTL ? "block" : "hidden"}>
                  فريقنا بقيادة الأسطورة مدام حسناء — التي &quot;تعمل يداها كالحرير&quot; — ومتخصصة الألوان هناء، التي تُنجز معجزات حتى على أغمق الشعور، يجمع بين الفن والإتقان التقني الذي يجعل عملائنا يعودون زيارة بعد زيارة.
                </span>
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { en: "Women-Owned & Operated", ar: "مملوك ويدار من النساء" },
                  { en: "Premium Color Specialists", ar: "متخصصات ألوان متميزات" },
                  { en: "Allergy-Safe Protocols", ar: "بروتوكولات آمنة للحساسية" },
                  { en: "Luxury Turkish Coffee", ar: "قهوة تركية فاخرة" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-[rgba(183,110,121,0.1)] rounded-full flex items-center justify-center text-[#B76E79] flex-shrink-0">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-[#2C1810] text-[0.95rem]">
                      <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-[120px] bg-gradient-to-b from-[#FAF7F2] to-[#F5EDE4]">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#B76E79] font-semibold text-sm uppercase tracking-[2px] mb-4">
              <span className={isRTL ? "hidden" : "inline"}>What We Offer</span>
              <span className={isRTL ? "inline" : "hidden"}>ما نقدمه</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#2C1810] leading-tight mb-5">
              <span className={isRTL ? "hidden" : "block"}>Signature Services</span>
              <span className={isRTL ? "block" : "hidden"}>خدماتنا المميزة</span>
            </h2>
            <p className="text-lg text-[#6B5B54] leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>
                From transformative color to restorative treatments, every service is delivered with precision and care.
              </span>
              <span className={isRTL ? "block" : "hidden"}>
                من الألوان التحويلية إلى العلاجات التجديدية، كل خدمة تُقدم بدقة وعناية.
              </span>
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Palette,
                en: "Expert Hair Coloring",
                ar: "صبغ الشعر الاحترافي",
                enDesc:
                  "Full color transformations, root touch-ups, and balayage by specialists who understand every shade and tone. Hanaa works magic even on the darkest hair.",
                arDesc:
                  "تحولات لونية كاملة، تغطية الجذور، وبالياج من متخصصات يفهمنا كل درجة ولون. هناء تُنجز معجزات حتى على أغمق الشعور.",
                enTag: "528+ Happy Clients",
                arTag: "٥٢٨+ عميلة سعيدة",
              },
              {
                icon: Sparkles,
                en: "Highlights & Lowlights",
                ar: "هايلايت ولوهايلايت",
                enDesc:
                  "Dimensional color techniques that add depth, movement, and radiance. We specialize in achieving stunning results on all hair types and colors.",
                arDesc:
                  "تقنيات لونية ثلاثية الأبعاد تضيف العمق، الحركة والإشراق. نتخصص في تحقيق نتائج مذهلة على جميع أنواع وألوان الشعر.",
                enTag: "Most Requested",
                arTag: "الأكثر طلباً",
              },
              {
                icon: Leaf,
                en: "Collagen Hair Treatment",
                ar: "علاج الكولاجين للشعر",
                enDesc:
                  "Deep restorative treatments that rebuild strength, restore shine, and protect against damage. Your hair's second chance at health.",
                arDesc:
                  "علاجات تجديدية عميقة تعيد بناء القوة، تستعيد اللمعان، وتحمي من التلف. فرصة ثانية لصحة شعرك.",
                enTag: "Premium Service",
                arTag: "خدمة فاخرة",
              },
              {
                icon: Wind,
                en: "Blow Dry & Styling",
                ar: "تسريحات الشعر",
                enDesc:
                  "From sleek and polished to voluminous waves — Sameera and our styling team create the perfect finish for every occasion.",
                arDesc:
                  "من الأنيق واللامع إلى المموج والمنفوش — سميرة وفريق التسريح لدينا يُنجزون اللمسة المثالية لكل مناسبة.",
                enTag: "Sameera's Specialty",
                arTag: "تخصص سميرة",
              },
              {
                icon: Scissors,
                en: "Elegant Hair Treatments",
                ar: "علاجات الشعر الأنيقة",
                enDesc:
                  "Keratin, protein masks, and scalp therapies designed to nourish from root to tip. Experience the 95+ five-star treatment reviews.",
                arDesc:
                  "كيراتين، أقنعة بروتين، وعلاجات فروة الرأس المصممة للتغذية من الجذور حتى الأطراف. جربي ما حظي بأكثر من ٩٥ تقييم خمس نجوم.",
                enTag: "95+ Reviews",
                arTag: "٩٥+ تقييم",
              },
              {
                icon: Coffee,
                en: "The Relook Experience",
                ar: "تجربة ريلوك",
                enDesc:
                  "Complimentary Turkish coffee, a warm welcome from our cheerful staff, and an atmosphere designed for relaxation and renewal.",
                arDesc:
                  "قهوة تركية مجانية، ترحيب حار من فريقنا البشوش، وأجواء مصممة للاسترخاء والتجديد.",
                enTag: "Included",
                arTag: "مضمنة",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="group bg-white rounded-[24px] p-10 border border-[#E8E0D8] hover:border-transparent hover:shadow-[0_12px_40px_rgba(44,24,16,0.12)] hover:-translate-y-2 transition-all duration-400 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B76E79] to-[#C9A961] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="w-16 h-16 bg-gradient-to-br from-[rgba(183,110,121,0.1)] to-[rgba(201,169,97,0.1)] rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-400">
                  <service.icon className="w-8 h-8 text-[#B76E79]" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#2C1810]">
                  <span className={isRTL ? "hidden" : "block"}>{service.en}</span>
                  <span className={isRTL ? "block" : "hidden"}>{service.ar}</span>
                </h3>
                <p className="text-[#6B5B54] text-[0.95rem] leading-relaxed mb-4">
                  <span className={isRTL ? "hidden" : "block"}>{service.enDesc}</span>
                  <span className={isRTL ? "block" : "hidden"}>{service.arDesc}</span>
                </p>
                <span className="inline-block bg-[rgba(183,110,121,0.08)] text-[#8E4A55] px-3 py-1 rounded-full text-xs font-semibold">
                  <span className={isRTL ? "hidden" : "inline"}>{service.enTag}</span>
                  <span className={isRTL ? "inline" : "hidden"}>{service.arTag}</span>
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#B76E79] font-semibold text-sm uppercase tracking-[2px] mb-4">
              <span className={isRTL ? "hidden" : "inline"}>Why Relook</span>
              <span className={isRTL ? "inline" : "hidden"}>لماذا ريلوك</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#2C1810] leading-tight mb-5">
              <span className={isRTL ? "hidden" : "block"}>The Relook Difference</span>
              <span className={isRTL ? "block" : "hidden"}>ما يميز ريلوك</span>
            </h2>
            <p className="text-lg text-[#6B5B54] leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>
                Six reasons why 1,822+ women trust us with their most important asset — their hair.
              </span>
              <span className={isRTL ? "block" : "hidden"}>
                ستة أسباب تجعل أكثر من ١٨٢٢ امرأة تثق بنا بأغلى ما تملك — شعرها.
              </span>
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                num: "01",
                en: "Women-Owned Legacy",
                ar: "إرث مملوك للنساء",
                enDesc: "Founded and led by women who understand women's hair. A safe, empowering space where your voice is heard.",
                arDesc: "مؤسس ويقوده نساء يفهمنا شعر المرأة. مساحة آمنة وتمكينية حيث يُسمع صوتك.",
              },
              {
                num: "02",
                en: "Color Mastery",
                ar: "إتقان الألوان",
                enDesc: "Hanaa's highlight expertise works on hair other salons refuse. Dark hair, resistant grays — we handle it all with confidence.",
                arDesc: "خبرة هناء في الهايلايت تعمل على شعر ترفضه صالونات أخرى. الشعر الداكن، الشيب المقاوم — نتعامل مع كل شيء بثقة.",
              },
              {
                num: "03",
                en: "Silk-Soft Technique",
                ar: "تقنية كالحرير",
                enDesc: "Madam Hosnaa's hands are described as \"working like silk.\" A gentle touch that delivers powerful, lasting results.",
                arDesc: "يدا مدام حسناء توصفان بأنهما \"تعملان كالحرير\". لمسة ناعمة تُقدم نتائج قوية ودائمة.",
              },
              {
                num: "04",
                en: "Precision Booking",
                ar: "حجز دقيق",
                enDesc: "Amira, our appointment coordinator, calls to confirm every detail. Your time is respected — no waiting, no rushing.",
                arDesc: "أميرة، منسقة المواعيد لدينا، تتصل للتأكد من كل التفاصيل. وقتك محترم — لا انتظار، لا استعجال.",
              },
              {
                num: "05",
                en: "Safety First",
                ar: "السلامة أولاً",
                enDesc: "We conduct allergy tests before every color service. Your scalp health is as important as the final look.",
                arDesc: "نُجري اختبارات الحساسية قبل كل خدمة صبغ. صحة فروة رأسك مهمة بنفس قدر المظهر النهائي.",
              },
              {
                num: "06",
                en: "4.7★ Consistency",
                ar: "اتساق ٤.٧★",
                enDesc: "With 1,822 reviews and counting, our reputation is built on delivering excellence — every single visit.",
                arDesc: "مع ١٨٢٢ تقييم ويزيد، سمعتنا مبنية على تقديم التميز — في كل زيارة.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="bg-white rounded-[24px] p-10 border border-[#E8E0D8] hover:border-[#B76E79] hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(44,24,16,0.08)] transition-all duration-400 text-center"
              >
                <div className="text-5xl font-bold text-[#B76E79] opacity-20 leading-none mb-4">{item.num}</div>
                <h3 className="text-[1.15rem] font-bold mb-3 text-[#2C1810]">
                  <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                  <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                </h3>
                <p className="text-[#6B5B54] text-[0.95rem] leading-relaxed">
                  <span className={isRTL ? "hidden" : "inline"}>{item.enDesc}</span>
                  <span className={isRTL ? "inline" : "hidden"}>{item.arDesc}</span>
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-[120px] bg-[#1A1A1A] text-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#C9A961] font-semibold text-sm uppercase tracking-[2px] mb-4">Gallery</div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight mb-5">The Relook Atmosphere</h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)] leading-relaxed">
              A glimpse into our world of beauty and relaxation.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              {
                src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=600&fit=crop",
                alt: "Salon Interior",
                label: "Luxury Interior",
              },
              {
                src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&h=600&fit=crop",
                alt: "Hair Coloring",
                label: "Color Artistry",
              },
              {
                src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=600&fit=crop",
                alt: "Hair Treatment",
                label: "Premium Treatments",
              },
              {
                src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=600&fit=crop",
                alt: "Blow Dry",
                label: "Perfect Finish",
              },
            ].map((img, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,24,16,0.6)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <span className="absolute bottom-4 left-4 text-white font-semibold z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                  {img.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#B76E79] font-semibold text-sm uppercase tracking-[2px] mb-4">
              <span className={isRTL ? "hidden" : "inline"}>Your Journey</span>
              <span className={isRTL ? "inline" : "hidden"}>رحلتك</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#2C1810] leading-tight mb-5">
              <span className={isRTL ? "hidden" : "block"}>The Relook Experience</span>
              <span className={isRTL ? "block" : "hidden"}>تجربة ريلوك</span>
            </h2>
            <p className="text-lg text-[#6B5B54] leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>Four simple steps to your most beautiful self.</span>
              <span className={isRTL ? "block" : "hidden"}>أربع خطوات بسيطة لأجمل نسخة منك.</span>
            </p>
          </motion.div>

          <div className="relative max-w-[900px] mx-auto">
            <div className="hidden lg:block absolute top-[40px] inset-x-[60px] h-[2px] bg-gradient-to-r from-[#B76E79] to-[#C9A961] opacity-30" />
            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-0"
            >
              {[
                {
                  num: "1",
                  en: "Book",
                  ar: "احجزي",
                  enDesc: "Call or WhatsApp us. Amira will confirm your appointment and discuss your desired look.",
                  arDesc: "اتصلي أو ارسلي واتساب. أميرة ستؤكد موعدك وتناقش المظهر المرغوب.",
                },
                {
                  num: "2",
                  en: "Consult",
                  ar: "استشاري",
                  enDesc: "Our stylists analyze your hair, discuss options, and conduct an allergy test if needed.",
                  arDesc: "مصففاتنا يحللن شعرك، يناقشن الخيارات، ويجرين اختبار حساسية إذا لزم.",
                },
                {
                  num: "3",
                  en: "Transform",
                  ar: "تحولي",
                  enDesc: "Relax with Turkish coffee while our artists work their magic. Every detail is perfected.",
                  arDesc: "استرخي مع القهوة التركية بينما يعمل فناناتنا سحرهن. كل تفصيل يُتقن.",
                },
                {
                  num: "4",
                  en: "Shine",
                  ar: "تألقي",
                  enDesc: "Leave with hair that turns heads. We provide aftercare tips to maintain your look.",
                  arDesc: "غادري بشعر يجذب الأنظار. نقدم نصائح للعناية للحفاظ على مظهرك.",
                },
              ].map((step, i) => (
                <motion.div key={i} variants={staggerItem} className="text-center relative z-10 flex-1">
                  <div className="w-20 h-20 bg-white border-2 border-[#B76E79] rounded-full flex items-center justify-center text-2xl font-bold text-[#B76E79] mx-auto mb-5 hover:bg-[#B76E79] hover:text-white hover:scale-110 transition-all duration-400">
                    {step.num}
                  </div>
                  <h3 className="text-[1.1rem] font-bold mb-2 text-[#2C1810]">
                    <span className={isRTL ? "hidden" : "inline"}>{step.en}</span>
                    <span className={isRTL ? "inline" : "hidden"}>{step.ar}</span>
                  </h3>
                  <p className="text-[#6B5B54] text-[0.9rem] max-w-[200px] mx-auto">
                    <span className={isRTL ? "hidden" : "inline"}>{step.enDesc}</span>
                    <span className={isRTL ? "inline" : "hidden"}>{step.arDesc}</span>
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-[120px] bg-[#1A1A1A] text-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#C9A961] font-semibold text-sm uppercase tracking-[2px] mb-4">Testimonials</div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight mb-5">
              <span className={isRTL ? "hidden" : "block"}>What Our Clients Say</span>
              <span className={isRTL ? "block" : "hidden"}>ماذا تقول عملائنا</span>
            </h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)] leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>Real reviews from real women who trust Salon Relook.</span>
              <span className={isRTL ? "block" : "hidden"}>تقييمات حقيقية من نساء حقيقيات يثقن بصالون ريلوك.</span>
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                textEn:
                  "\"The best! Hanaa did the best highlights for me when other salons refused to do it as my hair is so dark. Sameera is great in blow drying. And their Turkish coffee is delicious. Very nice staff from first step into the place.\"",
                textAr:
                  "\"الأفضل! هناء عملت لي أفضل هايلايت بينما رفضت صالونات أخرى بسبب سواد شعري. سميرة رائعة في التسريح. والقهوة التركية لذيذة. طاقم رائع من أول خطوة.\"",
                nameEn: "Reem A.",
                nameAr: "ريم أ.",
                roleEn: "Local Guide · 134 Reviews",
                roleAr: "مرشدة محلية · ١٣٤ تقييم",
                initials: "RA",
              },
              {
                textEn:
                  "\"A wonderful salon, I visit them continuously. A cheerful, cooperative team with beautiful souls. 'Madam' Hosnaa is an artist and her hands work like silk, mashallah. If you want colors... she is the one.\"",
                textAr:
                  "\"صالون رائع جداً، أزورهم باستمرار. طاقم بشوش ومتعاون وأرواحهم جميلة. 'مدام' حسناء فنانة ويدها تتلف بحرير ما شاء الله. اللي تبغى الألوان... هي الصح.\"",
                nameEn: "Aber F.",
                nameAr: "عابر ف.",
                roleEn: "5 Reviews · Regular Client",
                roleAr: "٥ تقييمات · عميلة دائمة",
                initials: "AF",
              },
              {
                textEn:
                  "\"This is not my first experience with Salon Relook — honestly, peak in taste and precision with appointments. Thank you to the appointment coordinator Amira, a person of taste who called to ask about my preferred time.\"",
                textAr:
                  "\"هذه مو أول تجربة لي مع صالون ريلوك — صراحة قمة بالذوق والدقة بالموعد. شكراً لمنسقة المواعيد أميرة، إنسانة ذوق اتصلت عشان تسألني عن الموعد اللي أبيه.\"",
                nameEn: "Nouf A.",
                nameAr: "نوف أ.",
                roleEn: "8 Reviews · 3 Photos",
                roleAr: "٨ تقييمات · ٣ صور",
                initials: "NA",
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="bg-[#242424] rounded-[24px] p-8 border border-[#3A3A3A] hover:border-[rgba(183,110,121,0.3)] hover:-translate-y-1 transition-all duration-400"
              >
                <div className="flex text-[#C9A961] mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#C9A961]" />
                  ))}
                </div>
                <p className="text-[rgba(255,255,255,0.85)] leading-relaxed mb-6 italic text-base">
                  <span className={isRTL ? "hidden" : "block"}>{t.textEn}</span>
                  <span className={isRTL ? "block" : "hidden"}>{t.textAr}</span>
                </p>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#B76E79] to-[#C9A961] flex items-center justify-center font-bold text-white text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-[0.95rem]">
                      <span className={isRTL ? "hidden" : "inline"}>{t.nameEn}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{t.nameAr}</span>
                    </div>
                    <div className="text-[rgba(255,255,255,0.5)] text-xs">
                      <span className={isRTL ? "hidden" : "inline"}>{t.roleEn}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{t.roleAr}</span>
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 bg-[rgba(201,169,97,0.15)] text-[#C9A961] px-2.5 py-1 rounded-full text-xs font-semibold">
                  <Check className="w-3 h-3" />
                  <span className={isRTL ? "hidden" : "inline"}>Verified Visit</span>
                  <span className={isRTL ? "inline" : "hidden"}>زيارة موثقة</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#B76E79] font-semibold text-sm uppercase tracking-[2px] mb-4">
              <span className={isRTL ? "hidden" : "inline"}>FAQ</span>
              <span className={isRTL ? "inline" : "hidden"}>الأسئلة الشائعة</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#2C1810] leading-tight mb-5">
              <span className={isRTL ? "hidden" : "block"}>Common Questions</span>
              <span className={isRTL ? "block" : "hidden"}>أسئلة شائعة</span>
            </h2>
            <p className="text-lg text-[#6B5B54] leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>Everything you need to know before your visit.</span>
              <span className={isRTL ? "block" : "hidden"}>كل ما تحتاجين معرفته قبل زيارتك.</span>
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="max-w-[800px] mx-auto">
            {[
              {
                qEn: "Do you conduct allergy tests before coloring?",
                qAr: "هل تجريون اختبارات الحساسية قبل الصبغ؟",
                aEn:
                  "Yes, absolutely. Your safety is our priority. We conduct a patch test 24-48 hours before any color service to ensure your scalp reacts well to our premium products. This is standard protocol for all new clients and recommended for returning clients trying new colors.",
                aAr:
                  "نعم، بالتأكيد. سلامتك هي أولويتنا. نُجري اختبار بقعي ٢٤-٤٨ ساعة قبل أي خدمة صبغ للتأكد من أن فروة رأسك تتفاعل بشكل جيد مع منتجاتنا الفاخرة. هذا بروتوكول قياسي لجميع العملاء الجدد وموصى به للعملاء الدائمين الذين يجربون ألواناً جديدة.",
              },
              {
                qEn: "What are your opening hours?",
                qAr: "ما هي ساعات العمل لديكم؟",
                aEn:
                  "We are open Tuesday through Saturday from 1:00 PM to 10:00 PM. We are closed on Sundays and Mondays. We recommend booking in advance, especially for weekend appointments, as our slots fill up quickly.",
                aAr:
                  "نعمل من الثلاثاء إلى السبت من ١ ظهراً حتى ١٠ مساءً. نغلق أيام الأحد والإثنين. نوصي بالحجز المسبق، خاصة لمواعيد نهاية الأسبوع، حيث تمتلئ أوقاتنا بسرعة.",
              },
              {
                qEn: "How do I book an appointment?",
                qAr: "كيف أحجز موعداً؟",
                aEn:
                  "You can book by calling us directly at +966 50 488 8945 or via WhatsApp at the same number. Our coordinator Amira will confirm your preferred date and time, and discuss your service needs to ensure we allocate the right amount of time for your visit.",
                aAr:
                  "يمكنك الحجز بالاتصال المباشر على +٩٦٦ ٥٠ ٤٨٨ ٨٩٤٥ أو عبر الواتساب على نفس الرقم. منسقتنا أميرة ستؤكد التاريخ والوقت المفضل، وتناقش احتياجات خدمتك لضمان تخصيص الوقت المناسب لزيارتك.",
              },
              {
                qEn: "Do you specialize in dark hair coloring?",
                qAr: "هل تتخصصون في صبغ الشعر الداكن؟",
                aEn:
                  "Yes! Hanaa, our color specialist, is renowned for achieving beautiful highlights and color transformations on dark hair that other salons often refuse. We use advanced techniques and premium products specifically chosen for dark and resistant hair types.",
                aAr:
                  "نعم! هناء، متخصصة الألوان لدينا، مشهورة بتحقيق هايلايت جميلة وتحولات لونية على الشعر الداكن الذي غالباً ما ترفضه صالونات أخرى. نستخدم تقنيات متقدمة ومنتجات فاخرة مختارة خصيصاً للشعر الداكن والمقاوم.",
              },
              {
                qEn: "Where are you located?",
                qAr: "أين تقعون؟",
                aEn:
                  "We are located in Al Khayat Center 2, Yahya al Mushairyqui Street, Al Andalus District, Jeddah 23321, Saudi Arabia. We are easily accessible with ample parking available in the center.",
                aAr:
                  "نقع في مركز الخياط ٢، شارع يحيى المشيريقي، حي الأندلس، جدة ٢٣٣٢١، المملكة العربية السعودية. سهل الوصول إلينا مع موقف سيارات واسع متوفر في المركز.",
              },
              {
                qEn: "What services do you offer?",
                qAr: "ما الخدمات التي تقدمونها؟",
                aEn:
                  "We offer a full range of luxury hair services including expert hair coloring, highlights and lowlights, collagen treatments, keratin therapy, blow drying and styling, haircuts, and elegant hair treatments. We also provide complimentary Turkish coffee and a relaxing atmosphere.",
                aAr:
                  "نقدم مجموعة كاملة من خدمات الشعر الفاخرة تشمل صبغ الشعر الاحترافي، الهايلايت واللوهايلايت، علاجات الكولاجين، علاج الكيراتين، التسريحات، القصات، وعلاجات الشعر الأنيقة. كما نقدم قهوة تركية مجانية وأجواء استرخاء.",
              },
            ].map((faq, i) => (
              <div key={i} className="border-b border-[#E8E0D8]">
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full bg-transparent border-none py-6 text-left flex justify-between items-center cursor-pointer transition-colors duration-300 hover:text-[#B76E79] text-[1.05rem] font-semibold text-[#2C1810]"
                  style={{ textAlign: isRTL ? "right" : "left" }}
                >
                  <span>
                    <span className={isRTL ? "hidden" : "inline"}>{faq.qEn}</span>
                    <span className={isRTL ? "inline" : "hidden"}>{faq.qAr}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#B76E79] flex-shrink-0 transition-transform duration-400 ${
                      activeFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-[#6B5B54] leading-relaxed">
                        <span className={isRTL ? "hidden" : "block"}>{faq.aEn}</span>
                        <span className={isRTL ? "block" : "hidden"}>{faq.aAr}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#B76E79] font-semibold text-sm uppercase tracking-[2px] mb-4">
              <span className={isRTL ? "hidden" : "inline"}>Find Us</span>
              <span className={isRTL ? "inline" : "hidden"}>موقعنا</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold text-[#2C1810] leading-tight mb-5">
              <span className={isRTL ? "hidden" : "block"}>Visit Salon Relook</span>
              <span className={isRTL ? "block" : "hidden"}>زوري صالون ريلوك</span>
            </h2>
            <p className="text-lg text-[#6B5B54] leading-relaxed">
              <span className={isRTL ? "hidden" : "block"}>Located in the heart of Al Andalus, Jeddah.</span>
              <span className={isRTL ? "block" : "hidden"}>يقع في قلب حي الأندلس بجدة.</span>
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h3 className="text-2xl font-bold mb-6">
                <span className={isRTL ? "hidden" : "inline"}>Salon Relook</span>
                <span className={isRTL ? "inline" : "hidden"}>صالون ريلوك</span>
              </h3>

              {[
                {
                  icon: MapPin,
                  enLabel: "Address",
                  arLabel: "العنوان",
                  enValue: "Al Khayat Center 2, Yahya al Mushairyqui, Al Andalus, Jeddah 23321, Saudi Arabia",
                  arValue: "مركز الخياط ٢، يحيى المشيريقي، الأندلس، جدة ٢٣٣٢١، المملكة العربية السعودية",
                },
                {
                  icon: Phone,
                  enLabel: "Phone",
                  arLabel: "الهاتف",
                  enValue: "+966 50 488 8945",
                  arValue: "+٩٦٦ ٥٠ ٤٨٨ ٨٩٤٥",
                },
                {
                  icon: Clock,
                  enLabel: "Hours",
                  arLabel: "الساعات",
                  enValue: "Tue - Sat: 1:00 PM - 10:00 PM\nSun - Mon: Closed",
                  arValue: "الثلاثاء - السبت: ١ ظ - ١٠ م\nالأحد - الإثنين: مغلق",
                },
                {
                  icon: MapPinned,
                  enLabel: "Plus Code",
                  arLabel: "الرمز",
                  enValue: "G4XX+7X Al Andalus, Jeddah",
                  arValue: "G4XX+7X Al Andalus, Jeddah",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 bg-[rgba(183,110,121,0.1)] rounded-xl flex items-center justify-center text-[#B76E79] flex-shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="block text-[#2C1810] mb-1">
                      <span className={isRTL ? "hidden" : "inline"}>{item.enLabel}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.arLabel}</span>
                    </strong>
                    <span className="text-[#6B5B54] text-[0.95rem] whitespace-pre-line">
                      <span className={isRTL ? "hidden" : "inline"}>{item.enValue}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.arValue}</span>
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }} className="rounded-[24px] overflow-hidden shadow-[0_12px_40px_rgba(44,24,16,0.12)] h-[400px] bg-[#242424]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.0!2d39.1728!3d21.5433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDMyJzM1LjkiTiAzOcKwMTAnMjIuMSJF!5e0!3m2!1sen!2ssa!4v1600000000000!5m2!1sen!2ssa"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Salon Relook Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-[120px] bg-gradient-to-br from-[#1A1A1A] to-[#242424] text-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <motion.div {...fadeInUp} className="max-w-[640px] mx-auto text-center mb-16">
            <div className="inline-block text-[#C9A961] font-semibold text-sm uppercase tracking-[2px] mb-4">Contact</div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold leading-tight mb-5">
              <span className={isRTL ? "hidden" : "inline"}>Get In Touch</span>
              <span className={isRTL ? "block" : "hidden"}>تواصلي معنا</span>
            </h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)] leading-relaxed">
              <span className={isRTL ? "hidden" : "inline"}>Ready for your transformation? Reach out today.</span>
              <span className={isRTL ? "block" : "hidden"}>مستعدة لتحولك؟ تواصلي معنا اليوم.</span>
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div {...fadeInUp}>
              <form
                onSubmit={handleFormSubmit}
                className="bg-[#242424] p-12 rounded-[24px] border border-[#3A3A3A]"
              >
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[rgba(255,255,255,0.9)] mb-2">
                    <span className={isRTL ? "hidden" : "inline"}>Your Name</span>
                    <span className={isRTL ? "inline" : "hidden"}>اسمك</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[#3A3A3A] rounded-lg px-4 py-3.5 text-white placeholder-[rgba(255,255,255,0.3)] focus:outline-none focus:border-[#B76E79] focus:bg-[rgba(255,255,255,0.08)] transition-all duration-300"
                    placeholder={isRTL ? "أدخلي اسمك" : "Enter your name"}
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[rgba(255,255,255,0.9)] mb-2">
                    <span className={isRTL ? "hidden" : "inline"}>Phone Number</span>
                    <span className={isRTL ? "inline" : "hidden"}>رقم الجوال</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[#3A3A3A] rounded-lg px-4 py-3.5 text-white placeholder-[rgba(255,255,255,0.3)] focus:outline-none focus:border-[#B76E79] focus:bg-[rgba(255,255,255,0.08)] transition-all duration-300"
                    placeholder={isRTL ? "+٩٦٦ ٥٠ ٠٠٠ ٠٠٠٠" : "+966 50 000 0000"}
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[rgba(255,255,255,0.9)] mb-2">
                    <span className={isRTL ? "hidden" : "inline"}>Service Interested In</span>
                    <span className={isRTL ? "inline" : "hidden"}>الخدمة المطلوبة</span>
                  </label>
                  <select
                    required
                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[#3A3A3A] rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-[#B76E79] focus:bg-[rgba(255,255,255,0.08)] transition-all duration-300"
                  >
                    {isRTL ? (
                      <>
                        <option value="">اختيار خدمة</option>
                        <option>صبغ الشعر</option>
                        <option>هايلايت</option>
                        <option>علاج الكولاجين</option>
                        <option>تسريحات الشعر</option>
                        <option>علاج الشعر</option>
                        <option>أخرى</option>
                      </>
                    ) : (
                      <>
                        <option value="">Select a service</option>
                        <option>Hair Coloring</option>
                        <option>Highlights</option>
                        <option>Collagen Treatment</option>
                        <option>Blow Dry & Styling</option>
                        <option>Hair Treatment</option>
                        <option>Other</option>
                      </>
                    )}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[rgba(255,255,255,0.9)] mb-2">
                    <span className={isRTL ? "hidden" : "inline"}>Preferred Date</span>
                    <span className={isRTL ? "inline" : "hidden"}>التاريخ المفضل</span>
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[#3A3A3A] rounded-lg px-4 py-3.5 text-white focus:outline-none focus:border-[#B76E79] focus:bg-[rgba(255,255,255,0.08)] transition-all duration-300"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[rgba(255,255,255,0.9)] mb-2">
                    <span className={isRTL ? "hidden" : "inline"}>Message (Optional)</span>
                    <span className={isRTL ? "inline" : "hidden"}>رسالة (اختياري)</span>
                  </label>
                  <textarea
                    rows={4}
                    className="w-full bg-[rgba(255,255,255,0.05)] border border-[#3A3A3A] rounded-lg px-4 py-3.5 text-white placeholder-[rgba(255,255,255,0.3)] focus:outline-none focus:border-[#B76E79] focus:bg-[rgba(255,255,255,0.08)] transition-all duration-300 resize-none"
                    placeholder={isRTL ? "اخبرينا عن أهداف شعرك..." : "Tell us about your hair goals..."}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus !== "idle"}
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold transition-all duration-400 ${
                    formStatus === "sent"
                      ? "bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white"
                      : "bg-gradient-to-br from-[#B76E79] to-[#8E4A55] text-white shadow-[0_8px_30px_rgba(183,110,121,0.35)] hover:shadow-[0_12px_40px_rgba(183,110,121,0.45)]"
                  }`}
                >
                  {formStatus === "idle" && (
                    <>
                      <span className={isRTL ? "hidden" : "inline"}>Request Appointment</span>
                      <span className={isRTL ? "inline" : "hidden"}>طلب موعد</span>
                    </>
                  )}
                  {formStatus === "sending" && (
                    <>
                      <span className={isRTL ? "hidden" : "inline"}>Sending...</span>
                      <span className={isRTL ? "inline" : "hidden"}>جاري الإرسال...</span>
                    </>
                  )}
                  {formStatus === "sent" && (
                    <>
                      <Check className="w-5 h-5" />
                      <span className={isRTL ? "hidden" : "inline"}>Appointment Requested!</span>
                      <span className={isRTL ? "inline" : "hidden"}>تم طلب الموعد!</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }} className="flex flex-col gap-6">
              <a
                href="https://wa.me/966504888945"
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-5 bg-[#242424] p-7 rounded-[24px] border border-[#3A3A3A] hover:border-[#B76E79] transition-all duration-400 no-underline text-white ${
                  isRTL ? "hover:-translate-x-2" : "hover:translate-x-2"
                }`}
              >
                <div className="w-14 h-14 bg-[rgba(37,211,102,0.15)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-7 h-7 text-[#25D366]" />
                </div>
                <div>
                  <strong className="block text-lg mb-1">
                    <span className={isRTL ? "hidden" : "inline"}>WhatsApp</span>
                    <span className={isRTL ? "inline" : "hidden"}>واتساب</span>
                  </strong>
                  <span className="text-[rgba(255,255,255,0.6)] text-sm">
                    <span className={isRTL ? "hidden" : "inline"}>
                      +966 50 488 8945
                      <br />
                      Fastest response time
                    </span>
                    <span className={isRTL ? "inline" : "hidden"}>
                      +٩٦٦ ٥٠ ٤٨٨ ٨٩٤٥
                      <br />
                      أسرع وقت للرد
                    </span>
                  </span>
                </div>
              </a>

              <a
                href="tel:+966504888945"
                className={`group flex items-center gap-5 bg-[#242424] p-7 rounded-[24px] border border-[#3A3A3A] hover:border-[#B76E79] transition-all duration-400 no-underline text-white ${
                  isRTL ? "hover:-translate-x-2" : "hover:translate-x-2"
                }`}
              >
                <div className="w-14 h-14 bg-[rgba(59,130,246,0.15)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-7 h-7 text-[#3B82F6]" />
                </div>
                <div>
                  <strong className="block text-lg mb-1">
                    <span className={isRTL ? "hidden" : "inline"}>Call Us</span>
                    <span className={isRTL ? "inline" : "hidden"}>اتصلي بنا</span>
                  </strong>
                  <span className="text-[rgba(255,255,255,0.6)] text-sm">
                    <span className={isRTL ? "hidden" : "inline"}>
                      +966 50 488 8945
                      <br />
                      Speak with Amira directly
                    </span>
                    <span className={isRTL ? "inline" : "hidden"}>
                      +٩٦٦ ٥٠ ٤٨٨ ٨٩٤٥
                      <br />
                      تحدثي مع أميرة مباشرة
                    </span>
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-5 bg-[#242424] p-7 rounded-[24px] border border-[#3A3A3A]">
                <div className="w-14 h-14 bg-[rgba(201,169,97,0.15)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-7 h-7 text-[#C9A961]" />
                </div>
                <div>
                  <strong className="block text-lg mb-1 text-white">
                    <span className={isRTL ? "hidden" : "inline"}>Working Hours</span>
                    <span className={isRTL ? "inline" : "hidden"}>ساعات العمل</span>
                  </strong>
                  <span className="text-[rgba(255,255,255,0.6)] text-sm whitespace-pre-line">
                    <span className={isRTL ? "hidden" : "inline"}>
                      Tue - Sat: 1 PM - 10 PM
                      <br />
                      Sun - Mon: Closed
                    </span>
                    <span className={isRTL ? "inline" : "hidden"}>
                      الثلاثاء - السبت: ١ ظ - ١٠ م
                      <br />
                      الأحد - الإثنين: مغلق
                    </span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#B76E79] to-[#8E4A55] text-white text-center py-[100px]">
        <div className="absolute -top-1/2 -left-[20%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] rounded-full" />
        <div className="max-w-[1280px] mx-auto px-6 relative z-10">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold mb-5 leading-tight">
            <span className={isRTL ? "hidden" : "block"}>
              Your Hair Deserves
              <br />
              the Relook Experience
            </span>
            <span className={isRTL ? "block" : "hidden"}>
              شعرك يستحق
              <br />
              تجربة ريلوك
            </span>
          </h2>
          <p className="text-xl opacity-90 max-w-[600px] mx-auto mb-10">
            <span className={isRTL ? "hidden" : "inline"}>
              Join 1,822+ women who have discovered their most beautiful selves at Jeddah&apos;s premier luxury salon.
            </span>
            <span className={isRTL ? "inline" : "hidden"}>
              انضمي لأكثر من ١٨٢٢ امرأة اكتشفن أجمل نسخة من أنفسهن في صالون جدة الفاخر.
            </span>
          </p>
          <a
            href="https://wa.me/966504888945"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#B76E79] px-11 py-5 rounded-full font-bold text-lg shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition-all duration-400 no-underline"
          >
            <span className={isRTL ? "hidden" : "inline"}>Book Your Appointment</span>
            <span className={isRTL ? "inline" : "hidden"}>احجزي موعدك</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111] text-[rgba(255,255,255,0.6)] pt-20 pb-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <a href="#" className="flex items-center gap-2 no-underline text-white mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-[#B76E79] to-[#8E4A55] rounded-xl flex items-center justify-center text-white text-xl font-bold">
                  R
                </div>
                <span className={`text-2xl font-bold tracking-tight ${isRTL ? "hidden" : "inline"}`}>Salon Relook</span>
                <span className={`text-2xl font-bold tracking-tight ${isRTL ? "inline" : "hidden"}`}>صالون ريلوك</span>
              </a>
              <p className="leading-relaxed text-[0.95rem] mb-6">
                <span className={isRTL ? "hidden" : "inline"}>
                  Jeddah&apos;s premier women-owned luxury hair salon. Where artistry meets precision, and every client leaves feeling transformed.
                </span>
                <span className={isRTL ? "inline" : "hidden"}>
                  صالون الشعر الفاخر المملوك للنساء في جدة. حيث يلتقي الفن بالدقة، وتغادر كل عميلة وهي تشعر بالتحول.
                </span>
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-10 h-10 bg-[rgba(255,255,255,0.05)] rounded-xl flex items-center justify-center text-white hover:bg-[#B76E79] hover:-translate-y-1 transition-all duration-400"
                >
                  <Camera className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  aria-label="Snapchat"
                  className="w-10 h-10 bg-[rgba(255,255,255,0.05)] rounded-xl flex items-center justify-center text-white hover:bg-[#B76E79] hover:-translate-y-1 transition-all duration-400 text-lg"
                >
                  👻
                </a>
                <a
                  href="#"
                  aria-label="TikTok"
                  className="w-10 h-10 bg-[rgba(255,255,255,0.05)] rounded-xl flex items-center justify-center text-white hover:bg-[#B76E79] hover:-translate-y-1 transition-all duration-400 text-lg"
                >
                  🎵
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">
                <span className={isRTL ? "hidden" : "inline"}>Services</span>
                <span className={isRTL ? "inline" : "hidden"}>الخدمات</span>
              </h4>
              <ul className="list-none space-y-3">
                {[
                  { en: "Hair Coloring", ar: "صبغ الشعر" },
                  { en: "Highlights", ar: "هايلايت" },
                  { en: "Collagen Treatment", ar: "علاج الكولاجين" },
                  { en: "Blow Dry", ar: "تسريحات" },
                ].map((item, i) => (
                  <li key={i}>
                    <a href="#services" className="text-[rgba(255,255,255,0.6)] hover:text-[#B76E79] transition-colors duration-300 text-sm no-underline">
                      <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">
                <span className={isRTL ? "hidden" : "inline"}>Company</span>
                <span className={isRTL ? "inline" : "hidden"}>الشركة</span>
              </h4>
              <ul className="list-none space-y-3">
                {[
                  { en: "About Us", ar: "من نحن", href: "#about" },
                  { en: "Reviews", ar: "التقييمات", href: "#testimonials" },
                  { en: "FAQ", ar: "الأسئلة الشائعة", href: "#faq" },
                  { en: "Contact", ar: "تواصل معنا", href: "#contact" },
                ].map((item, i) => (
                  <li key={i}>
                    <a href={item.href} className="text-[rgba(255,255,255,0.6)] hover:text-[#B76E79] transition-colors duration-300 text-sm no-underline">
                      <span className={isRTL ? "hidden" : "inline"}>{item.en}</span>
                      <span className={isRTL ? "inline" : "hidden"}>{item.ar}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">
                <span className={isRTL ? "hidden" : "inline"}>Contact</span>
                <span className={isRTL ? "inline" : "hidden"}>تواصل</span>
              </h4>
              <ul className="list-none space-y-3">
                <li>
                  <a href="tel:+966504888945" className="text-[rgba(255,255,255,0.6)] hover:text-[#B76E79] transition-colors duration-300 text-sm no-underline">
                    +966 50 488 8945
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/966504888945" className="text-[rgba(255,255,255,0.6)] hover:text-[#B76E79] transition-colors duration-300 text-sm no-underline">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <span className="text-[rgba(255,255,255,0.6)] text-sm">
                    <span className={isRTL ? "hidden" : "inline"}>Al Khayat Center 2, Al Andalus</span>
                    <span className={isRTL ? "inline" : "hidden"}>مركز الخياط ٢، الأندلس</span>
                  </span>
                </li>
                <li>
                  <span className="text-[rgba(255,255,255,0.6)] text-sm">
                    <span className={isRTL ? "hidden" : "inline"}>Jeddah 23321, Saudi Arabia</span>
                    <span className={isRTL ? "inline" : "hidden"}>جدة ٢٣٣٢١، السعودية</span>
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[rgba(255,255,255,0.08)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <span>
              <span className={isRTL ? "hidden" : "inline"}>© 2026 Salon Relook. All rights reserved. Women-owned business.</span>
              <span className={isRTL ? "inline" : "hidden"}>© ٢٠٢٦ صالون ريلوك. جميع الحقوق محفوظة. مؤسسة مملوكة للنساء.</span>
            </span>
            <a href="#" className="text-[rgba(255,255,255,0.5)] hover:text-[#B76E79] transition-colors no-underline">
              <span className={isRTL ? "hidden" : "inline"}>Privacy Policy</span>
              <span className={isRTL ? "inline" : "hidden"}>سياسة الخصوصية</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}