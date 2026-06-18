"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useAnimation, AnimatePresence } from "framer-motion";
import Marquee from "react-fast-marquee";

// ─── ICONS ────────────────────────────────────────────────────────────────────

const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg viewBox="0 0 20 20" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} className="w-4 h-4 text-amber-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 text-violet-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const HeadsetIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3.75a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM12 3.75C12 3.75 15.75 6 15.75 9.75M3 9.75C3 6 6.75 3.75 9 3.75" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 15.375c0-2.071-1.679-3.75-3.75-3.75S13.5 13.304 13.5 15.375v2.25c0 2.071 1.679 3.75 3.75 3.75S21 19.696 21 17.625v-2.25zM3 15.375c0-2.071 1.679-3.75 3.75-3.75S10.5 13.304 10.5 15.375v2.25C10.5 19.696 8.821 21.375 6.75 21.375S3 19.696 3 17.625v-2.25z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
  </svg>
);

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
  </svg>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
);

const ShoppingBagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

const CodeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
  </svg>
);

const BankIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
  </svg>
);

const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.269 20.876L5.999 12zm0 0h7.5" />
  </svg>
);

const QuoteIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-violet-500/30">
    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
  </svg>
);

// ─── DATA ─────────────────────────────────────────────────────────────────────

const reviews = [
  { name: "Sarah Mitchell", role: "VP Operations, NovaTech", text: "InfoExtreme transformed our support from a bottleneck into a competitive advantage. CSAT scores jumped 41% in two quarters.", stars: 5, initials: "SM" },
  { name: "James Okafor", role: "CEO, Meridian Logistics", text: "The dispatching support team is seamlessly integrated with our ops. It feels like an in-house team that already knows our business.", stars: 5, initials: "JO" },
  { name: "Priya Sharma", role: "CTO, FinVault", text: "Enterprise-grade security, compliant with every regulation we operate under. They handled our fintech onboarding cases flawlessly.", stars: 5, initials: "PS" },
  { name: "David Chen", role: "Head of CX, ShopNation", text: "We scaled from 500 to 50,000 monthly tickets without hiring a single full-time agent. Remarkable execution.", stars: 5, initials: "DC" },
  { name: "Amara Osei", role: "Director, HealthBridge", text: "Patient support is sensitive work. InfoExtreme's healthcare team handled every case with empathy and HIPAA precision.", stars: 5, initials: "AO" },
  { name: "Lucas Ferreira", role: "VP Growth, SaaSly", text: "Our trial-to-paid conversion improved when support response times dropped to under 2 minutes. Pure ROI.", stars: 5, initials: "LF" },
];

const services = [
  { label: "Truck Dispatching", icon: <TruckIcon /> },
  { label: "Logistics Support", icon: <GlobeIcon /> },
  { label: "E-commerce Customer Care", icon: <ShoppingBagIcon /> },
  { label: "SaaS Support", icon: <CodeIcon /> },
  { label: "Healthcare Support", icon: <HeartIcon /> },
  { label: "Financial Services", icon: <BankIcon /> },
  { label: "Technical Support", icon: <WrenchIcon /> },
];

const stats = [
  { value: "98%", label: "Customer Satisfaction" },
  { value: "2min", label: "Avg. First Response" },
  { value: "500+", label: "Enterprise Clients" },
  { value: "24/7", label: "Global Coverage" },
];

// ─── ANIMATED SECTION WRAPPER ─────────────────────────────────────────────────

function FadeInSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── FLOATING REVIEW CARD ─────────────────────────────────────────────────────

function FloatingCard({
  children,
  className,
  delay = 0,
  amplitude = 10,
}: {
  children: React.ReactNode;
  className: string;
  delay?: number;
  amplitude?: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
    >
      <motion.div
        animate={{ y: [0, -amplitude, 0] }}
        transition={{ duration: 3.5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setSubmitted(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#07070f] text-white overflow-x-hidden font-sans">

      {/* ── NOISE TEXTURE OVERLAY ── */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />

      {/* ── NAV ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-50 flex items-center justify-between px-6 md:px-12 lg:px-20 py-5 border-b border-white/5 backdrop-blur-xl bg-[#07070f]/80"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
            <HeadsetIcon />
          </div>
          <span className="font-semibold tracking-tight text-lg">InfoExtreme<span className="text-violet-400"> Enterprises</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60">
          {["Services", "Mission", "Reviews", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors duration-200">{item}</a>
          ))}
        </div>
        <a href="#contact" className="text-sm px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 transition-colors duration-200 font-medium">
          Get Started
        </a>
      </motion.nav>

      {/* ════════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════════ */}
      <section className="relative z-10 min-h-[92vh] flex items-center px-6 md:px-12 lg:px-20 pt-10 pb-20">

        {/* BG blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-32 w-[600px] h-[600px] rounded-full bg-violet-700/20 blur-[120px]" />
          <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-blue-700/15 blur-[100px]" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full max-w-7xl mx-auto">

          {/* LEFT */}
          <div className="flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-violet-400 uppercase bg-violet-500/10 border border-violet-500/20 px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                Enterprise Customer Service
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                We Provide{" "}
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
                  Customer Service
                </span>{" "}
                Solutions to Every Enterprise
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-white/60 text-lg leading-relaxed max-w-xl"
            >
              Scalable, AI-powered and human-assisted support across logistics, e-commerce, healthcare, and SaaS — built for teams that can't afford downtime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3 text-sm text-white/50"
            >
              {["No setup fees", "ISO 27001 compliant", "Dedicated account manager"].map((f) => (
                <span key={f} className="flex items-center gap-1.5">
                  <CheckCircleIcon /> {f}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 font-semibold text-sm shadow-lg shadow-violet-900/40 transition-all duration-200 active:scale-95"
              >
                Get Started <ArrowRightIcon />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 hover:border-violet-500/40 text-white/70 hover:text-white font-medium text-sm transition-all duration-200"
              >
                Explore Services
              </a>
            </motion.div>

            {/* Stat row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4"
            >
              {stats.map((s, i) => (
                <div key={i} className="flex flex-col gap-0.5">
                  <span className="text-2xl font-bold bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent">{s.value}</span>
                  <span className="text-xs text-white/40">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — image + floating cards */}
          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-72 sm:w-80 lg:w-[360px]"
            >
              {/* Purple glow behind image */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600/30 to-blue-600/20 blur-2xl scale-110" />

              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-violet-950/60" style={{ aspectRatio: "3/4" }}>
                <Image
                  src="/womenimage.png"
                  alt="InfoExtreme customer service professional"
                  fill
                  className="object-cover object-center"
                  priority
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070f]/60 via-transparent to-transparent" />
              </div>

              {/* ── FLOATING CARDS ── */}

              {/* Card 1: Live chat notification — top left */}
              <FloatingCard className="-left-16 sm:-left-20 top-8 z-20" delay={0.8} amplitude={8}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-4 py-3 shadow-xl w-44">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">Live Support</span>
                  </div>
                  <p className="text-xs text-white/80 leading-snug">"Hi! How can I assist you today?"</p>
                  <p className="text-[10px] text-white/40 mt-1">Moco AI · just now</p>
                </div>
              </FloatingCard>

              {/* Card 2: Star rating — top right */}
              <FloatingCard className="-right-12 sm:-right-16 top-20 z-20" delay={1.0} amplitude={12}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-4 py-3 shadow-xl w-36">
                  <div className="flex gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                  </div>
                  <p className="text-xs font-semibold text-white">4.9 / 5.0</p>
                  <p className="text-[10px] text-white/40">Based on 3,200 reviews</p>
                </div>
              </FloatingCard>

              {/* Card 3: Testimonial mini — bottom left */}
              <FloatingCard className="-left-14 sm:-left-20 bottom-20 z-20" delay={1.2} amplitude={10}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-4 py-3 shadow-xl w-48">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-[10px] font-bold">JO</div>
                    <div>
                      <p className="text-xs font-semibold text-white">James Okafor</p>
                      <p className="text-[10px] text-white/40">Meridian Logistics</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/70 leading-snug">"Feels like an in-house team that already knows our business."</p>
                </div>
              </FloatingCard>

              {/* Card 5: Mini testimonial — bottom center-right */}
              <FloatingCard className="-right-8 bottom-6 z-20" delay={1.6} amplitude={7}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-4 py-3 shadow-xl w-44">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center text-[9px] font-bold">PS</div>
                    <div>
                      <p className="text-[11px] font-semibold">Priya S.</p>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-white/60">"Flawless fintech compliance support."</p>
                </div>
              </FloatingCard>

            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          REVIEWS MARQUEE
      ════════════════════════════════════════════ */}
      <section id="reviews" className="relative z-10 py-20 border-t border-white/5 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#07070f] to-transparent z-10" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#07070f] to-transparent z-10" />
        </div>

        <FadeInSection className="text-center mb-12 px-6">
          <p className="text-xs tracking-widest uppercase text-violet-400 font-semibold mb-2">Trusted by teams worldwide</p>
          <h2 className="text-3xl md:text-4xl font-bold">What our clients say</h2>
        </FadeInSection>

        <Marquee pauseOnHover speed={38} gradient={false} className="gap-5">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="mx-3 w-[300px] shrink-0 bg-white/[0.04] border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-violet-500/30 transition-colors duration-300"
            >
              <QuoteIcon />
              <p className="text-sm text-white/75 mt-2 mb-5 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-xs font-bold shrink-0">
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{r.name}</p>
                    <p className="text-xs text-white/40">{r.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(r.stars)].map((_, j) => <StarIcon key={j} />)}
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </section>

      {/* ════════════════════════════════════════════
          SERVICES MARQUEE
      ════════════════════════════════════════════ */}
      <section id="services" className="relative z-10 py-20 border-t border-white/5 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#07070f] to-transparent z-10" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#07070f] to-transparent z-10" />
        </div>

        <FadeInSection className="text-center mb-12 px-6">
          <p className="text-xs tracking-widest uppercase text-violet-400 font-semibold mb-2">What we do</p>
          <h2 className="text-3xl md:text-4xl font-bold">Services we provide</h2>
          <p className="text-white/50 mt-3 max-w-xl mx-auto text-sm">From dispatching to healthcare — enterprise-grade support across every vertical your business operates in.</p>
        </FadeInSection>

        {/* Row 1 — left to right */}
        <Marquee speed={32} gradient={false} className="mb-4">
          {services.map((s, i) => (
            <div
              key={i}
              className="mx-2.5 flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.05] border border-white/10 text-sm font-medium text-white/80 hover:border-violet-500/50 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-default whitespace-nowrap"
              style={{ boxShadow: "0 0 20px rgba(139,92,246,0.05)" }}
            >
              <span className="text-violet-400">{s.icon}</span>
              {s.label}
            </div>
          ))}
        </Marquee>

        {/* Row 2 — right to left */}
        <Marquee direction="right" speed={28} gradient={false}>
          {[...services].reverse().map((s, i) => (
            <div
              key={i}
              className="mx-2.5 flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/[0.05] border border-white/10 text-sm font-medium text-white/80 hover:border-blue-500/50 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-default whitespace-nowrap"
            >
              <span className="text-blue-400">{s.icon}</span>
              {s.label}
            </div>
          ))}
        </Marquee>
      </section>

      {/* ════════════════════════════════════════════
          MISSION SECTION
      ════════════════════════════════════════════ */}
      <section id="mission" className="relative z-10 py-28 px-6 md:px-12 border-t border-white/5 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[700px] h-[400px] rounded-full bg-violet-700/10 blur-[100px]" />
          </div>
        </div>

        <FadeInSection className="relative z-10 max-w-3xl mx-auto text-center">
          <span className="text-xs tracking-widest uppercase text-violet-400 font-semibold">Our Purpose</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-8 leading-tight">Our Mission</h2>
          <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light">
            To deliver{" "}
            <span className="text-white font-medium">scalable, AI-powered</span> and{" "}
            <span className="text-white font-medium">human-assisted</span> customer service solutions that help enterprises deliver{" "}
            <span className="bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent font-semibold">world-class customer experiences</span>{" "}
            globally.
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { label: "AI-Augmented", desc: "Smart triage and instant draft replies powered by LLMs, reviewed by human agents." },
              { label: "Always Human", desc: "Every escalation reaches an expert who understands context, culture, and nuance." },
              { label: "Enterprise-Ready", desc: "SOC 2, ISO 27001, HIPAA, and PCI DSS compliant infrastructure by default." },
            ].map((p, i) => (
              <FadeInSection key={i} delay={i * 0.12} className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 text-left hover:border-violet-500/30 transition-colors duration-300">
                <h3 className="font-semibold mb-2 text-violet-300">{p.label}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>
              </FadeInSection>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* ════════════════════════════════════════════
          CONTACT SECTION
      ════════════════════════════════════════════ */}
      <section id="contact" className="relative z-10 py-24 px-6 md:px-12 border-t border-white/5">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-blue-700/10 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <FadeInSection className="text-center mb-12">
            <span className="text-xs tracking-widest uppercase text-violet-400 font-semibold">Get in touch</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-3">Start the conversation</h2>
            <p className="text-white/50 text-sm">Tell us about your enterprise. We'll get back within one business day.</p>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/[0.04] border border-emerald-500/30 rounded-3xl p-12 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                    <CheckCircleIcon />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Message received</h3>
                  <p className="text-white/50 text-sm">We'll reach out to you within one business day.</p>
                </motion.div>
              ) : (
                <motion.div key="form" className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-sm">
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs text-white/50 font-medium uppercase tracking-wider mb-2">Full Name</label>
                      <input
                        type="text"
                        placeholder="Jane Doe"
                        value={formState.name}
                        onChange={(e) => setFormState((p) => ({ ...p, name: e.target.value }))}
                        className="w-full bg-white/[0.05] border border-white/10 focus:border-violet-500/60 focus:outline-none focus:ring-1 focus:ring-violet-500/30 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 font-medium uppercase tracking-wider mb-2">Work Email</label>
                      <input
                        type="email"
                        placeholder="jane@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState((p) => ({ ...p, email: e.target.value }))}
                        className="w-full bg-white/[0.05] border border-white/10 focus:border-violet-500/60 focus:outline-none focus:ring-1 focus:ring-violet-500/30 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 font-medium uppercase tracking-wider mb-2">Message</label>
                      <textarea
                        rows={5}
                        placeholder="Tell us about your team size, industry, and support challenges..."
                        value={formState.message}
                        onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                        className="w-full bg-white/[0.05] border border-white/10 focus:border-violet-500/60 focus:outline-none focus:ring-1 focus:ring-violet-500/30 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/25 transition-all duration-200 resize-none"
                      />
                    </div>
                    <button
                      onClick={handleSubmit}
                      className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 font-semibold text-sm shadow-lg shadow-violet-900/30 transition-all duration-200 active:scale-[0.98]"
                    >
                      <SendIcon /> Send Message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </FadeInSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t border-white/5 py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
              <span className="text-[9px] font-bold">IE</span>
            </div>
            <span className="text-sm text-white/50">InfoExtreme Enterprises</span>
          </div>
          <p className="text-xs text-white/30">© {new Date().getFullYear()} InfoExtreme Enterprises. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-white/40">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/70 transition-colors">Security</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
