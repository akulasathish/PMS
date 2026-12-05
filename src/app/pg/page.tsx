"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValueEvent, type MotionValue } from 'framer-motion';
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  X,
  Send,
  User,
  ArrowRight,
  Menu,
  ChevronLeft,
  ChevronRight,
  Wifi,
  Zap,
  ShieldCheck,
  UtensilsCrossed,
  Sparkles,
  Bath,
  MapPin,
  Calendar,
  Leaf,
  BatteryCharging,
  Shirt,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Eye,
  DoorOpen,
  BedDouble,
  Lock,
  Layers,
  Calculator,
  SlidersHorizontal,
  Snowflake,
  Check,
} from 'lucide-react';

/* ─── Intersection Observer for Reveal Animations ────────────────────────────── */
function useIntersectionObserver(options: IntersectionObserverInit = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (ref.current) obs.unobserve(ref.current);
      }
    }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px', ...options });

    const el = ref.current;
    if (el) obs.observe(el);
    return () => { if (el) obs.unobserve(el); };
  }, []);

  return [ref, isVisible] as const;
}

/* ─── Smooth Counter Hook ────────────────────────────────────────────────────── */
function useCountUp(target: number, triggered: boolean, duration = 800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!triggered) return;
    let n = 0;
    const step = Math.max(Math.floor(duration / target), 30);
    const t = setInterval(() => {
      n++;
      setCount(n);
      if (n >= target) clearInterval(t);
    }, step);
    return () => clearInterval(t);
  }, [triggered, target, duration]);
  return count;
}

/* ─── Animated Section Component ─────────────────────────────────────────────── */
interface AnimProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dir?: 'up' | 'left' | 'right' | 'none';
  delay?: number;
}
function Anim({ children, className = '', id, dir = 'up', delay = 0 }: AnimProps) {
  const [ref, visible] = useIntersectionObserver();
  const init = dir === 'up' ? 'translate-y-12' : dir === 'left' ? '-translate-x-10' : dir === 'right' ? 'translate-x-10' : '';
  return (
    <section
      id={id}
      ref={ref}
      style={{ transitionDuration: '800ms', transitionDelay: `${delay}ms` }}
      className={`transition-all ease-out ${dir === 'none' || visible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${init}`} ${className}`}
    >
      {children}
    </section>
  );
}

/* ─── Stat Card Component ────────────────────────────────────────────────────── */
function StatCard({
  num,
  label,
  desc,
  triggered,
  icon: Icon,
}: {
  num: number;
  label: string;
  desc: string;
  triggered: boolean;
  icon: React.ElementType;
}) {
  const c = useCountUp(num, triggered, 600 + num * 60);
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white border border-[#EADBCE] p-8 hover:shadow-2xl hover:border-[#D4A843]/60 hover:-translate-y-1.5 transition-all duration-350">
      <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-[#D4A843]/10 -translate-y-8 translate-x-8 group-hover:scale-125 transition-transform duration-500" />
      <div className="flex items-center justify-between mb-4">
        <span className="font-fraunces font-bold text-4xl sm:text-5xl text-[#0A1F17] leading-none tracking-tight">
          {String(c).padStart(2, '0')}
        </span>
        <div className="w-12 h-12 rounded-2xl bg-[#0A1F17]/5 flex items-center justify-center text-[#D4A843] group-hover:bg-[#0A1F17] group-hover:text-[#D4A843] transition-colors duration-300">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <h3 className="font-jakarta font-bold text-base text-[#0A1F17] mb-2">{label}</h3>
      <p className="font-jakarta text-xs sm:text-sm text-[#556961] leading-relaxed">{desc}</p>
    </div>
  );
}

/* ─── Custom Colored Bespoke Vector SVGs for Key Amenities ───────────────────── */
function SvgElectricity({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#F59E0B" fillOpacity="0.22" />
      <path d="M18 3L7 17H16L14 29L25 15H16L18 3Z" fill="url(#boltGrad)" stroke="#FEF08A" strokeWidth="1" strokeLinejoin="round" />
      <defs>
        <linearGradient id="boltGrad" x1="16" y1="3" x2="16" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE047" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgMeals({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#EA580C" fillOpacity="0.22" />
      <path d="M12 7C11.5 8.5 12.5 9.5 12 11" stroke="#FDBA74" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 6C15.5 8 16.5 9 16 11" stroke="#FED7AA" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M20 7C19.5 8.5 20.5 9.5 20 11" stroke="#FDBA74" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6 14C6 13.4 6.4 13 7 13H25C25.6 13 26 13.4 26 14V15C26 15.6 25.6 16 25 16H7C6.4 16 6 15.6 6 15V14Z" fill="#FB923C" />
      <path d="M7 16C7.5 22 10.5 25 16 25C21.5 25 24.5 22 25 16H7Z" fill="url(#potGrad)" stroke="#F97316" strokeWidth="1" />
      <path d="M4 15C4 13.9 4.9 13 6 13V16C4.9 16 4 15.1 4 15Z" fill="#F97316" />
      <path d="M28 15C28 15.1 27.1 16 26 16V13C27.1 13 28 13.9 28 15Z" fill="#F97316" />
      <defs>
        <linearGradient id="potGrad" x1="16" y1="16" x2="16" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EA580C" />
          <stop offset="1" stopColor="#9A3412" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgVegCooking({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#16A34A" fillOpacity="0.22" />
      <path d="M10 13C9 10 12 8 15 9C17 7 21 8 20 11C23 10 25 13 23 15H9C8.5 14 9 13 10 13Z" fill="#4ADE80" />
      <circle cx="13" cy="11" r="2" fill="#EF4444" />
      <circle cx="19" cy="12" r="1.5" fill="#EF4444" />
      <circle cx="16" cy="13" r="1.5" fill="#FACC15" />
      <path d="M6 15C6.5 22 10 25 16 25C22 25 25.5 22 26 15H6Z" fill="url(#bowlGrad)" stroke="#86EFAC" strokeWidth="1" />
      <defs>
        <linearGradient id="bowlGrad" x1="16" y1="15" x2="16" y2="25" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#15803D" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgWifi({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#0284C7" fillOpacity="0.22" />
      <path d="M6 11C11.5 6 20.5 6 26 11" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M9.5 15C13.2 11.5 18.8 11.5 22.5 15" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M13 19C14.7 17.3 17.3 17.3 19 19" stroke="#BAE6FD" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="16" cy="24" r="2.4" fill="#38BDF8" />
    </svg>
  );
}

function SvgPowerBackup({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#10B981" fillOpacity="0.22" />
      <rect x="9" y="8" width="14" height="18" rx="3" fill="url(#batGrad)" stroke="#34D399" strokeWidth="1.2" />
      <rect x="13" y="5" width="6" height="3" rx="1" fill="#34D399" />
      <path d="M17 11L13 18H18L15 23L21 16H16L17 11Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="0.5" />
      <defs>
        <linearGradient id="batGrad" x1="16" y1="8" x2="16" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#059669" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgWashroom({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#06B6D4" fillOpacity="0.22" />
      <path d="M6 14H16V10" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 14L10 18H22L20 14H12Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
      <circle cx="13" cy="21" r="1.2" fill="#38BDF8" />
      <circle cx="16" cy="21" r="1.2" fill="#38BDF8" />
      <circle cx="19" cy="21" r="1.2" fill="#38BDF8" />
      <circle cx="12" cy="25" r="1.2" fill="#67E8F9" />
      <circle cx="16" cy="26" r="1.2" fill="#67E8F9" />
      <circle cx="20" cy="25" r="1.2" fill="#67E8F9" />
    </svg>
  );
}

function SvgSanitization({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#FBBF24" fillOpacity="0.22" />
      <path d="M16 4L17.8 11.2L25 13L17.8 14.8L16 22L14.2 14.8L7 13L14.2 11.2L16 4Z" fill="url(#sparkleGrad)" stroke="#FEF08A" strokeWidth="0.8" />
      <path d="M24 19L24.8 22.2L28 23L24.8 23.8L24 27L23.2 23.8L20 23L23.2 22.2L24 19Z" fill="#FDE047" />
      <path d="M8 20L8.6 22.4L11 23L8.6 23.6L8 26L7.4 23.6L5 23L7.4 22.4L8 20Z" fill="#FDE047" />
      <defs>
        <linearGradient id="sparkleGrad" x1="16" y1="4" x2="16" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FACC15" />
          <stop offset="1" stopColor="#CA8A04" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgMadhapur({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#EF4444" fillOpacity="0.22" />
      <path d="M16 6C11.6 6 8 9.6 8 14C8 19.5 16 27 16 27C16 27 24 19.5 24 14C24 9.6 20.4 6 16 6Z" fill="url(#pinGrad)" stroke="#F87171" strokeWidth="1" />
      <circle cx="16" cy="13.5" r="3.5" fill="#FFFFFF" />
      <defs>
        <linearGradient id="pinGrad" x1="16" y1="6" x2="16" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F87171" />
          <stop offset="1" stopColor="#B91C1C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgSecurity({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#6366F1" fillOpacity="0.22" />
      <path d="M16 6L8 9.5V16C8 21.5 11.5 25.5 16 27C20.5 25.5 24 21.5 24 16V9.5L16 6Z" fill="url(#shieldGrad)" stroke="#818CF8" strokeWidth="1.2" />
      <path d="M12.5 16L15 18.5L19.5 13.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="shieldGrad" x1="16" y1="6" x2="16" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#312E81" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SvgLaundry({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#3B82F6" fillOpacity="0.22" />
      <rect x="8" y="6" width="16" height="20" rx="3" fill="url(#washGrad)" stroke="#60A5FA" strokeWidth="1.2" />
      <circle cx="12" cy="10" r="1.2" fill="#BFDBFE" />
      <line x1="16" y1="10" x2="21" y2="10" stroke="#BFDBFE" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="18" r="5" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="1.2" />
      <path d="M14 17C14.5 16 16.5 16 17 17C17.5 18 19.5 18 20 17" stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" />
      <defs>
        <linearGradient id="washGrad" x1="16" y1="6" x2="16" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Bespoke StaySync Architectural Watermarks (Zero Circles · Rectilinear Stationery) ─── */
function WatermarkRealityLens() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Top-Right Rectilinear Camera Framing & Architectural Grid Marks (Zero Circles) */}
      <svg
        className="absolute top-2 right-2 sm:right-8 w-[340px] h-[260px] sm:w-[460px] sm:h-[340px] text-[#0D1F17] opacity-[0.22]"
        viewBox="0 0 460 340"
        fill="none"
      >
        {/* Outer Calibration Frame Corners */}
        <path d="M90 60 L90 36 L124 36" stroke="#8A6B2D" strokeWidth="1.6" />
        <path d="M410 60 L410 36 L376 36" stroke="#8A6B2D" strokeWidth="1.6" />
        <path d="M90 250 L90 274 L124 274" stroke="#8A6B2D" strokeWidth="1.6" />
        <path d="M410 250 L410 274 L376 274" stroke="#8A6B2D" strokeWidth="1.6" />
        {/* Inner Viewfinder Rectangles */}
        <rect x="130" y="64" width="240" height="182" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
        <rect x="195" y="112" width="110" height="86" stroke="#8A6B2D" strokeWidth="1.2" />
        {/* Optical Axis Hairlines */}
        <line x1="250" y1="24" x2="250" y2="288" stroke="currentColor" strokeWidth="0.9" />
        <line x1="76" y1="155" x2="424" y2="155" stroke="currentColor" strokeWidth="0.9" />
        {/* Architectural Elevation Text */}
        <text x="130" y="29" fill="#8A6B2D" fontSize="9.5" fontFamily="monospace" letterSpacing="3">
          1:1 SCALE · 17.4483°N 78.3915°E
        </text>
      </svg>

      {/* Bottom-Left Millimeter Drafting Rule */}
      <svg
        className="absolute bottom-6 left-4 sm:left-12 w-64 h-20 text-[#8A6B2D] opacity-[0.28]"
        viewBox="0 0 260 80"
        fill="none"
      >
        <line x1="0" y1="62" x2="220" y2="62" stroke="currentColor" strokeWidth="1.3" />
        {[0, 22, 44, 66, 88, 110, 132, 154, 176, 198, 220].map((x, i) => (
          <line
            key={x}
            x1={x}
            y1={i % 5 === 0 ? 44 : 53}
            x2={x}
            y2="62"
            stroke="currentColor"
            strokeWidth={i % 5 === 0 ? '1.3' : '0.9'}
          />
        ))}
        <text x="0" y="34" fill="#0D1F17" fontSize="9" fontFamily="monospace" letterSpacing="2.5">
          STAYSYNC · MADHAPUR ARCHIVE
        </text>
      </svg>
    </div>
  );
}

function WatermarkSuiteFloorplan() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Top-Right Architectural Suite Floorplan Blueprint Schematic (Zero Circles) */}
      <svg
        className="absolute -top-2 right-0 lg:right-8 w-[340px] h-[280px] sm:w-[460px] sm:h-[360px] text-[#0D1F17] opacity-[0.22]"
        viewBox="0 0 480 380"
        fill="none"
      >
        <rect x="60" y="34" width="360" height="270" stroke="currentColor" strokeWidth="1.4" />
        <rect x="66" y="40" width="348" height="258" stroke="currentColor" strokeWidth="0.9" />
        <path d="M66 40 L186 40 L186 144 L66 144" stroke="currentColor" strokeWidth="1.3" />
        {/* Angular Architectural Door Swing Indication */}
        <path d="M186 98 L230 144 L186 144" stroke="#8A6B2D" strokeWidth="1.1" strokeDasharray="3 4" />
        {/* Twin Suite Beds */}
        <rect x="242" y="68" width="66" height="98" stroke="currentColor" strokeWidth="1.2" />
        <rect x="250" y="76" width="50" height="20" stroke="#8A6B2D" strokeWidth="1.1" />
        <rect x="326" y="68" width="66" height="98" stroke="currentColor" strokeWidth="1.2" />
        <rect x="334" y="76" width="50" height="20" stroke="#8A6B2D" strokeWidth="1.1" />
        {/* Wardrobe & Desk Millwork */}
        <rect x="242" y="246" width="140" height="34" stroke="currentColor" strokeWidth="1.1" />
        <line x1="242" y1="263" x2="382" y2="263" stroke="#8A6B2D" strokeWidth="1" strokeDasharray="4 4" />
        {/* Dimension Lines */}
        <line x1="60" y1="20" x2="420" y2="20" stroke="#8A6B2D" strokeWidth="1.1" />
        <line x1="60" y1="14" x2="60" y2="26" stroke="#8A6B2D" strokeWidth="1.3" />
        <line x1="420" y1="14" x2="420" y2="26" stroke="#8A6B2D" strokeWidth="1.3" />
        <text x="195" y="15" fill="#8A6B2D" fontSize="9" fontFamily="monospace" letterSpacing="2">
          SUITE ELEVATION · PLAN A
        </text>
        {/* Sharp Angular Diamond North Pointer (No Circle) */}
        <polygon points="115,212 131,238 115,264 99,238" stroke="currentColor" strokeWidth="1.1" />
        <path d="M115 212 L120 238 L115 232 L110 238 Z" fill="#8A6B2D" />
        <text x="111" y="205" fill="currentColor" fontSize="9" fontFamily="monospace">
          N
        </text>
      </svg>

      {/* Bottom-Left StaySync Geometric Roof Gable Watermark */}
      <svg
        className="absolute bottom-10 -left-8 w-72 h-72 text-[#8A6B2D] opacity-[0.24]"
        viewBox="0 0 320 320"
        fill="none"
      >
        <path d="M40 200 L160 88 L280 200" stroke="currentColor" strokeWidth="1.6" />
        <path d="M72 200 L160 118 L248 200" stroke="#0D1F17" strokeWidth="1.3" />
        <line x1="40" y1="226" x2="280" y2="226" stroke="currentColor" strokeWidth="1.1" />
        <text x="88" y="252" fill="#0D1F17" fontSize="10" fontFamily="monospace" letterSpacing="4">
          STAYSYNC RESIDENCES
        </text>
      </svg>
    </div>
  );
}

function WatermarkCulinaryHeritage() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Top-Left Diamond Lattice & Hand-Drafted Botanical Line Engraving (Zero Circles) */}
      <svg
        className="absolute -top-6 -left-6 w-[320px] h-[300px] sm:w-[380px] sm:h-[340px] text-[#8A6B2D] opacity-[0.24]"
        viewBox="0 0 380 340"
        fill="none"
      >
        {/* Framed Deccan Architectural Octagon / Rotated Diamond Filigree */}
        <rect x="64" y="54" width="160" height="160" stroke="currentColor" strokeWidth="1.2" />
        <rect
          x="64"
          y="54"
          width="160"
          height="160"
          transform="rotate(45 144 134)"
          stroke="#0D1F17"
          strokeWidth="1.1"
          strokeDasharray="4 5"
        />
        <rect x="98" y="88" width="92" height="92" stroke="currentColor" strokeWidth="1" />
        {/* Botanical Leaf Stalk */}
        <path d="M144 252 C144 190 170 144 224 96" stroke="#0D1F17" strokeWidth="1.4" />
        <path d="M168 168 C192 156 212 160 226 176 C202 186 180 182 168 168 Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M186 138 C176 114 182 94 200 82 C210 106 204 128 186 138 Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M152 204 C126 190 112 172 110 150 C134 160 148 178 152 204 Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      {/* Bottom-Right Framed Dining Crest Box */}
      <svg
        className="absolute -bottom-6 -right-4 w-[300px] h-[220px] text-[#0D1F17] opacity-[0.22]"
        viewBox="0 0 300 220"
        fill="none"
      >
        <rect x="52" y="52" width="210" height="120" stroke="currentColor" strokeWidth="1.2" />
        <rect x="60" y="60" width="194" height="104" stroke="#8A6B2D" strokeWidth="1" />
        <text x="86" y="116" fill="currentColor" fontSize="9.5" fontFamily="monospace" letterSpacing="3.5">
          HOMESTYLE · PURE VEG LINE
        </text>
      </svg>
    </div>
  );
}

function WatermarkResidenceCrest() {
  return (
    <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
      {/* Top-Right StaySync Signature Architectural Roof Crest */}
      <svg
        className="absolute top-6 right-4 lg:right-12 w-[340px] h-[250px] sm:w-[440px] sm:h-[310px] text-[#0D1F17] opacity-[0.24]"
        viewBox="0 0 460 340"
        fill="none"
      >
        <path d="M60 220 L230 68 L400 220" stroke="currentColor" strokeWidth="1.6" />
        <path d="M108 220 L230 112 L352 220" stroke="#8A6B2D" strokeWidth="1.4" />
        <path d="M156 220 L230 156 L304 220" stroke="currentColor" strokeWidth="1.2" />
        <line x1="120" y1="220" x2="120" y2="286" stroke="currentColor" strokeWidth="1.2" />
        <line x1="230" y1="156" x2="230" y2="286" stroke="#8A6B2D" strokeWidth="1.1" strokeDasharray="3 5" />
        <line x1="340" y1="220" x2="340" y2="286" stroke="currentColor" strokeWidth="1.2" />
        <line x1="60" y1="286" x2="400" y2="286" stroke="currentColor" strokeWidth="1.5" />
        <text x="128" y="312" fill="currentColor" fontSize="10" fontFamily="monospace" letterSpacing="4.5">
          STAYSYNC · TEN STANDARDS
        </text>
      </svg>

      {/* Architectural Margin Columns */}
      <div
        className="absolute inset-x-0 top-0 h-[360px] opacity-[0.12]"
        style={{
          backgroundImage: 'linear-gradient(90deg, #8A6B2D 1px, transparent 1px)',
          backgroundSize: '136px 100%',
        }}
      />
    </div>
  );
}

/* ─── Isolated Memoized Video Element (Zero Unwanted Restarts on State Change) ─ */
const TourVideoElement = React.memo(function TourVideoElement({
  videoRef,
  onPlayStateChange,
}: {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  onPlayStateChange: (playing: boolean) => void;
}) {
  return (
    <video
      ref={videoRef}
      src="/pg/video/intro.mp4"
      playsInline
      muted
      loop
      preload="auto"
      poster="/pg/video/intro-poster.jpg"
      className="w-full h-full object-cover"
      onPlay={() => onPlayStateChange(true)}
      onPause={() => onPlayStateChange(false)}
      onEnded={() => onPlayStateChange(false)}
    />
  );
});

/* ─── Reality Tour Section (Self-Contained · Synced Mobile & Desktop Scrubber) ── */
function RealityTourSection({
  openWA: _openWA,
  setShowVisitModal: _setShowVisitModal,
}: {
  openWA: (room?: string) => void;
  setShowVisitModal: (show: boolean) => void;
}) {
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const timeDisplayRef = useRef<HTMLSpanElement | null>(null);
  const desktopBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileBarRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const manualPauseRef = useRef(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  // Calibrated to exact scenes in /pg/video/intro.mp4 (duration ~15.7s)
  const videoChapters = [
    {
      num: '01',
      time: 0,
      endTime: 3.8,
      title: 'Acoustic Teak Entry',
      tag: '00:00',
      desc: 'Solid security door opening into the residence',
      mobileTitle: 'Door',
    },
    {
      num: '02',
      time: 3.8,
      endTime: 7.2,
      title: 'Split AC & Bedroom Layout',
      tag: '00:04',
      desc: 'True ceiling height, natural daylight & twin spacing',
      mobileTitle: 'Suite',
    },
    {
      num: '03',
      time: 7.2,
      endTime: 11.2,
      title: 'Full-Height Wooden Wardrobe',
      tag: '00:07',
      desc: 'Dedicated lockable storage & spacious bedside access',
      mobileTitle: 'Wardrobe',
    },
    {
      num: '04',
      time: 11.2,
      endTime: 15.7,
      title: 'En-Suite Bath, AC & Security',
      tag: '00:11',
      desc: 'In-room basin, ventilation window & attached bathroom entry',
      mobileTitle: 'En-Suite',
    },
  ];

  // Autoplay muted when video container itself enters view; honor manual pauses & never reset currentTime
  useEffect(() => {
    const target = videoWrapRef.current;
    const vid = videoRef.current;
    if (!target || !vid) return;

    vid.muted = true;
    vid.defaultMuted = true;
    vid.playsInline = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        const v = videoRef.current;
        if (!v) return;
        if (entry.isIntersecting) {
          if (v.paused && !manualPauseRef.current) {
            v.play().catch(() => { });
          }
        } else {
          if (!v.paused) {
            v.pause();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Direct 60fps progress bar sync via requestAnimationFrame (identical on mobile & desktop, 0ms lag)
  const syncBarsToVideo = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    const dur = Number.isFinite(v.duration) && v.duration > 1 ? v.duration : 15.7;
    const cur = Math.min(dur, Math.max(0, v.currentTime));

    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${(cur / dur) * 100}%`;
    }
    if (timeDisplayRef.current) {
      timeDisplayRef.current.textContent = `${Math.floor(cur)}s / ${Math.round(dur)}s`;
    }

    const newIdx = cur >= 11.2 ? 3 : cur >= 7.2 ? 2 : cur >= 3.8 ? 1 : 0;
    setActiveChapterIndex((prev) => (prev !== newIdx ? newIdx : prev));

    const ends = [3.8, 7.2, 11.2, dur];
    const starts = [0, 3.8, 7.2, 11.2];
    for (let i = 0; i < 4; i++) {
      const chStart = starts[i];
      const chEnd = ends[i];
      const pct =
        cur >= chEnd
          ? 100
          : cur <= chStart
            ? 0
            : Math.min(100, Math.max(0, ((cur - chStart) / (chEnd - chStart)) * 100));
      const dEl = desktopBarRefs.current[i];
      const mEl = mobileBarRefs.current[i];
      if (dEl) dEl.style.width = `${pct}%`;
      if (mEl) mEl.style.width = `${pct}%`;
    }
  }, []);

  useEffect(() => {
    syncBarsToVideo();
    if (!isVideoPlaying) return;
    let rafId = 0;
    const tick = () => {
      syncBarsToVideo();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVideoPlaying, syncBarsToVideo]);

  const toggleVideoPlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      manualPauseRef.current = false;
      v.play().catch(() => { });
    } else {
      manualPauseRef.current = true;
      v.pause();
    }
  };

  const toggleVideoMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    setIsVideoMuted(nextMuted);
  };

  const seekToChapter = (seconds: number, idx: number) => {
    const v = videoRef.current;
    setActiveChapterIndex(idx);
    manualPauseRef.current = false;
    if (!v) return;
    if (v.readyState >= 1) {
      v.currentTime = seconds;
      syncBarsToVideo();
    }
    if (v.paused) {
      v.play().catch(() => { });
    }
  };

  const activeChapter = videoChapters[activeChapterIndex] || videoChapters[0];

  return (
    <section
      id="video-tour"
      className="relative py-8 sm:py-10 lg:py-10 px-4 sm:px-8 lg:px-12 pg-paper scroll-mt-16 text-[#0D1F17] border-t border-[#E5DFD5] overflow-hidden"
    >
      <WatermarkRealityLens />
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Mobile-Only Centered Header */}
        <div className="lg:hidden text-center max-w-lg mx-auto mb-5">
          <h2
            className="font-playfair font-semibold text-[#0D1F17] leading-[1.06] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(1.95rem, 7.6vw, 2.6rem)' }}
          >
            The Reality Tour.{' '}
            <span className="font-normal italic text-[#8A6B2D]">Zero Illusions.</span>
          </h2>
          <p className="font-manrope text-[#35483F] mt-2 text-xs sm:text-[13.5px] leading-relaxed">
            No wide-angle distortion. Continuous handheld footage inside our real rooms.
          </p>
        </div>

        {/* Clean 2-Column Editorial Studio Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 xl:gap-14 items-center">
          {/* LEFT (Desktop 5 Cols) / TOP (Mobile): Iconic Titanium Smartphone Video Centerpiece */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              ref={videoWrapRef}
              className="relative w-full"
              style={{ maxWidth: 'clamp(195px, calc((100svh - 250px) * 0.5625), 258px)' }}
            >
              {/* Ground Halo */}
              <div className="absolute -inset-3 bg-gradient-to-b from-[#8A6B2D]/10 via-transparent to-[#0B1D16]/15 blur-2xl rounded-[52px] pointer-events-none" />

              {/* Hardware Side Buttons */}
              <div className="absolute -left-[4px] top-24 sm:top-28 w-[4px] h-6 bg-[#2A3036] rounded-l-sm" />
              <div className="absolute -left-[4px] top-34 sm:top-40 w-[4px] h-11 bg-[#2A3036] rounded-l-sm" />
              <div className="absolute -left-[4px] top-48 sm:top-56 w-[4px] h-11 bg-[#2A3036] rounded-l-sm" />
              <div className="absolute -right-[4px] top-32 sm:top-38 w-[4px] h-16 bg-[#2A3036] rounded-r-sm" />

              {/* Titanium Smartphone Outer Chassis */}
              <div className="relative rounded-[40px] sm:rounded-[46px] p-[7px] sm:p-[9px] bg-gradient-to-b from-[#2B3137] via-[#1B1F23] to-[#111417] shadow-[0_32px_72px_-18px_rgba(11,29,22,0.45),0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.22)]">
                {/* Inner 9:16 Screen */}
                <div
                  onClick={toggleVideoPlay}
                  className="relative aspect-[9/16] rounded-[33px] sm:rounded-[37px] bg-black overflow-hidden select-none cursor-pointer group ring-1 ring-black/80"
                >
                  {/* Dynamic Island */}
                  <div className="absolute top-2.5 inset-x-0 mx-auto w-20 sm:w-24 h-5 bg-black rounded-full z-30 flex items-center justify-between px-2.5 shadow-md border border-white/10 pointer-events-none">
                    <div className="w-2 h-2 rounded-full bg-[#0C131C] ring-1 ring-white/10" />
                    <div className="w-1.5 h-1.5 rounded-full bg-[#181D22]" />
                  </div>

                  {/* Isolated Continuous Video Player */}
                  <TourVideoElement
                    videoRef={videoRef}
                    onPlayStateChange={setIsVideoPlaying}
                  />

                  {/* Subtle Specular Glass Glare */}
                  <div
                    className="absolute inset-0 pointer-events-none z-10 opacity-20 mix-blend-overlay"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 45%)',
                    }}
                  />

                  {/* Top Viewfinder Bar */}
                  <div className="absolute top-0 inset-x-0 px-3.5 pt-9 pb-3 bg-gradient-to-b from-black/80 via-black/30 to-transparent z-15 flex items-center justify-between pointer-events-none">
                    <span className="font-manrope text-[10px] font-bold uppercase tracking-[0.16em] text-white/95">
                      Raw Feed
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-black/55 border border-white/20 font-manrope text-[9px] font-bold text-[#E5C573]">
                        1080p
                      </span>
                      <button
                        type="button"
                        onClick={toggleVideoMute}
                        className="p-1.5 rounded-full bg-black/65 hover:bg-black text-white pointer-events-auto border border-white/25 transition-transform active:scale-95 cursor-pointer"
                        aria-label={isVideoMuted ? 'Unmute audio' : 'Mute audio'}
                      >
                        {isVideoMuted ? (
                          <VolumeX className="w-3 h-3 text-white/85" />
                        ) : (
                          <Volume2 className="w-3 h-3 text-[#E5C573]" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Paused Play Overlay */}
                  {!isVideoPlaying && (
                    <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 z-20 p-4 text-center">
                      <div className="w-14 h-14 rounded-full bg-white text-[#0D1F17] flex items-center justify-center shadow-2xl group-hover:scale-105 active:scale-95 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                      <span className="font-manrope text-[11px] font-bold text-white tracking-wider uppercase bg-black/70 px-3.5 py-1.5 rounded-full border border-white/20">
                        Tap to Play
                      </span>
                    </div>
                  )}

                  {/* Bottom Live Chapter & 60fps Progress Track */}
                  <div className="absolute bottom-0 inset-x-0 px-3.5 pb-5 pt-8 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-15 pointer-events-none">
                    <div className="flex items-center justify-between font-manrope text-[10px] font-bold text-white/95 mb-1.5">
                      <span className="text-[#E5C573] truncate pr-2">
                        {activeChapter.num} · {activeChapter.title}
                      </span>
                      <span ref={timeDisplayRef} className="font-mono text-[10px] text-white/75 shrink-0">
                        0s / 16s
                      </span>
                    </div>
                    <div className="w-full h-1 rounded-full bg-white/25 overflow-hidden">
                      <div
                        ref={progressBarRef}
                        className="h-full bg-[#E5C573] rounded-full"
                        style={{ width: '0%' }}
                      />
                    </div>
                  </div>

                  {/* Home Indicator */}
                  <div className="absolute bottom-1.5 inset-x-0 mx-auto w-24 h-1 bg-white/45 rounded-full z-25 pointer-events-none" />
                </div>
              </div>

              <div className="mt-3 text-center font-manrope text-xs font-medium text-[#4A5D54]">
                Uncut 1× smartphone lens · Opp. ITR, Madhapur
              </div>
            </div>

            {/* MOBILE-ONLY: 4-Segment Synced Chapter Scrubber with Exact rAF Progress Bars */}
            <div className="lg:hidden w-full max-w-md mt-5">
              <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-[#F5F2EC] border border-[#E4DDD2]">
                {videoChapters.map((ch, idx) => {
                  const isActive = activeChapterIndex === idx;
                  return (
                    <button
                      key={ch.tag}
                      type="button"
                      onClick={() => seekToChapter(ch.time, idx)}
                      className={`relative py-2 px-1.5 rounded-xl font-manrope text-center overflow-hidden transition-colors cursor-pointer ${isActive ? 'text-white' : 'text-[#35483F]'
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="mobileTourPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#0B1D16]"
                        />
                      )}
                      <span className="relative z-10 block text-[11px] font-extrabold leading-tight truncate">
                        {ch.mobileTitle}
                      </span>
                      <span
                        className={`relative z-10 block font-mono text-[9px] mt-0.5 ${isActive ? 'text-[#E5C573]' : 'text-[#8A6B2D]'
                          }`}
                      >
                        {ch.tag}
                      </span>

                      {/* Synced Micro Progress Track per Tab */}
                      <span className="relative z-10 block mt-1.5 h-[2px] w-full rounded-full bg-black/15 overflow-hidden">
                        <span
                          ref={(el) => {
                            mobileBarRefs.current[idx] = el;
                          }}
                          className={`block h-full ${isActive ? 'bg-[#E5C573]' : 'bg-[#8A6B2D]/60'}`}
                          style={{ width: '0%' }}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Chapter Context Line */}
              <div className="mt-2.5 px-2 text-center">
                <p className="font-manrope text-xs text-[#35483F] font-medium">
                  <span className="font-bold text-[#0D1F17]">{activeChapter.title}:</span>{' '}
                  {activeChapter.desc}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT (Desktop 7 Cols) / BOTTOM (Mobile): Editorial Timeline & Trust Standards */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="hidden lg:block mb-5">
              <h2
                className="font-playfair font-semibold text-[#0D1F17] leading-[1.03] tracking-[-0.025em]"
                style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.85rem)' }}
              >
                The Reality Tour.{' '}
                <span className="font-normal italic text-[#8A6B2D]">Zero Illusions.</span>
              </h2>
              <p className="font-manrope text-[#2E4037] mt-3 text-[15px] leading-relaxed max-w-xl font-medium">
                No 0.5× wide-angle lenses. No retouching. Fifteen seconds of raw, continuous handheld footage walking through our actual rooms in Madhapur.
              </p>
            </div>

            {/* Desktop Hairline Interactive Chapter Scrubber (0ms Lag rAF Synced Fill) */}
            <div className="hidden lg:block border-y border-[#E4DDD2] divide-y divide-[#ECE7DE]">
              {videoChapters.map((ch, idx) => {
                const isActive = activeChapterIndex === idx;
                return (
                  <button
                    key={ch.tag}
                    type="button"
                    onClick={() => seekToChapter(ch.time, idx)}
                    className="w-full text-left py-3 px-3.5 relative group cursor-pointer transition-colors"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="tourActiveRail"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-[#F7F4EE] border-l-[3px] border-[#8A6B2D] pointer-events-none"
                      />
                    )}

                    <div className="relative z-10 flex items-baseline justify-between gap-6">
                      <div className="flex items-baseline gap-5 min-w-0">
                        <span
                          className={`font-playfair italic font-medium text-2xl tabular-nums transition-colors duration-300 ${isActive ? 'text-[#8A6B2D]' : 'text-[#B5A894] group-hover:text-[#8A6B2D]'
                            }`}
                        >
                          {ch.num}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`font-playfair font-semibold text-xl leading-snug transition-transform duration-300 ${isActive
                                ? 'text-[#0D1F17] translate-x-1'
                                : 'text-[#0D1F17]/80 group-hover:text-[#0D1F17] group-hover:translate-x-1'
                              }`}
                          >
                            {ch.title}
                          </div>
                          <p className="font-manrope text-[13px] text-[#4A5D54] mt-0.5">
                            {ch.desc}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`font-mono text-xs font-bold shrink-0 transition-colors ${isActive ? 'text-[#166534]' : 'text-[#8A6B2D]/75'
                          }`}
                      >
                        {ch.tag}
                      </span>
                    </div>

                    <div className="relative z-10 mt-3 h-[2px] w-full bg-[#E8E2D7] overflow-hidden">
                      <div
                        ref={(el) => {
                          desktopBarRefs.current[idx] = el;
                        }}
                        className={`h-full ${isActive ? 'bg-[#166534]' : 'bg-[#8A6B2D]/50'}`}
                        style={{ width: '0%' }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean Hairline Verification Footnotes (Visible on BOTH Desktop & Mobile) */}
            <div className="mt-5 lg:mt-6 pt-4 border-t border-[#E4DDD2] lg:border-t-0 lg:pt-0 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-[#E4DDD2]">
              <div className="sm:pr-6">
                <div className="font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A6B2D]">
                  1:1 Real Scale
                </div>
                <div className="font-playfair font-semibold text-lg text-[#0D1F17] mt-1">
                  Zero Distortion
                </div>
                <p className="font-manrope text-xs text-[#4A5D54] mt-1 leading-relaxed">
                  Standard 1× lens matching true room volume and clearances.
                </p>
              </div>

              <div className="sm:px-6">
                <div className="font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-[#166534]">
                  Live Video Call
                </div>
                <div className="font-playfair font-semibold text-lg text-[#0D1F17] mt-1">
                  On-Demand Tour
                </div>
                <p className="font-manrope text-xs text-[#4A5D54] mt-1 leading-relaxed">
                  Real-time WhatsApp video call from any room, 9 AM – 9 PM.
                </p>
              </div>

              <div className="sm:pl-6">
                <div className="font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-[#8A6B2D]">
                  Opp. ITR · St. 6
                </div>
                <div className="font-playfair font-semibold text-lg text-[#0D1F17] mt-1">
                  Walk In Any Day
                </div>
                <p className="font-manrope text-xs text-[#4A5D54] mt-1 leading-relaxed">
                  Inspect rooms, test Wi-Fi speed, and sample dining directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   VIEWPORT-LOCKED ARCHITECTURAL CINEMA — TEN ESSENTIALS (ZERO CARDS · EXACT SYNC)
═══════════════════════════════════════════════════════════════════════════════ */
function TenEssentialsSection() {
  const cinemaRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevChapterRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<1 | -1>(1);
  const [mobileChapter, setMobileChapter] = useState(0);
  const [activeManifesto, setActiveManifesto] = useState<string | null>(null);

  // Measure the exact chapter closest to viewport center on scroll so image transitions NEVER drift
  useEffect(() => {
    let raf = 0;
    const syncNearestChapter = () => {
      raf = 0;
      const focalY = window.innerHeight * 0.46;
      let bestIdx = 0;
      let bestDist = Infinity;

      for (let i = 0; i < chapterRefs.current.length; i++) {
        const el = chapterRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.5;
        const dist = Math.abs(centerY - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }

      if (bestIdx !== prevChapterRef.current) {
        setScrollDirection(bestIdx > prevChapterRef.current ? 1 : -1);
        prevChapterRef.current = bestIdx;
        setActiveChapter(bestIdx);
      }
    };

    const onScrollOrResize = () => {
      if (!raf) raf = requestAnimationFrame(syncNearestChapter);
    };

    syncNearestChapter();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const chapters = [
    {
      num: '01',
      title: 'Power is free.',
      italic: 'Every watt.',
      metric: '₹0 / Month',
      copy: 'Zero commercial sub-meters on your wall. Run your air conditioner through peak Hyderabad summer while your electricity bill reads exactly ₹0.',
      statA: { label: 'Sub-Meter Tariff', value: '₹0 / unit' },
      statB: { label: 'Summer Usage', value: 'Unrestricted' },
      image: '/pg/essentials/free-ac.jpg',
      imageAlt: 'Sunlit executive room with wall-mounted split AC and remote on teak nightstand',
    },
    {
      num: '02',
      title: 'Dual 200 Mbps',
      italic: 'enterprise fiber.',
      metric: '2× ISP Failover',
      copy: 'Two independent optical fiber providers run across the residence with automated failover—engineered for zero-drop video calls, coding, and hybrid work.',
      statA: { label: 'Line Capacity', value: '200 Mbps × 2' },
      statB: { label: 'Failover Mode', value: 'Automatic' },
      image: '/pg/rooms/hero-luxury-facility.jpg',
      imageAlt: 'Executive workspace desk with enterprise Wi-Fi router overlooking HITEC City towers',
    },
    {
      num: '03',
      title: 'Private attached',
      italic: 'washrooms.',
      metric: '24/7 Hot Geyser',
      copy: 'Every bedroom opens directly into its own modern western bathroom with a dedicated hot-water geyser—no shared hallways or morning wait times.',
      statA: { label: 'Privacy', value: 'In-Room Only' },
      statB: { label: 'Hot Water', value: '24/7 Geyser' },
      image: '/pg/essentials/ensuite-washroom.jpg',
      imageAlt: 'Private attached western washroom with frameless glass shower and wall water geyser',
    },
    {
      num: '04',
      title: 'Multiple washing machines.',
      italic: 'Unlimited usage.',
      metric: 'Unlimited · ₹0',
      copy: 'Multiple automatic washing machines are available for residents with completely unlimited complimentary usage—no token slots, no load caps, and no outside laundry bills.',
      statA: { label: 'Machines', value: 'Multiple On-Site' },
      statB: { label: 'Usage Limit', value: 'Unlimited Free' },
      image: '/pg/essentials/free-laundry.jpg',
      imageAlt: 'Brushed-silver front-load automatic washing machines under a warm teak counter with fresh towels',
    },
    {
      num: '05',
      title: 'Homestyle food by chefs,',
      italic: 'hygiene first.',
      metric: '3 Meals · Chef-Prepared',
      copy: 'Dedicated in-house chefs cook three fresh homestyle meals daily in a strictly sanitized, hygiene-maintained kitchen—with separate pure-vegetarian cookware and complimentary morning office dabba packing.',
      statA: { label: 'Kitchen Standard', value: 'In-House Chefs & Hygiene' },
      statB: { label: 'Veg Cookware', value: '100% Separate' },
      image: '/pg/gallery/hero-luxury-dining.jpg',
      imageAlt: 'Warm sunlit homestyle Indian meal spread with fresh phulkas, paneer curry, biryani, and raita',
    },
    {
      num: '06',
      title: 'Every morning',
      italic: 'housekeeping.',
      metric: 'Daily · 7 Days',
      copy: 'Every single morning, dedicated housekeeping staff sweep, mop, and sanitize your bedroom, attached washroom, and corridors—so you leave fresh and return to spotless calm.',
      statA: { label: 'Cadence', value: 'Every Morning' },
      statB: { label: 'Scope', value: 'Room & Washroom' },
      image: '/pg/rooms/hero-luxury-bedroom.jpg',
      imageAlt: 'Spotless sunlit twin executive bedroom freshly cleaned with gleaming floor and crisp linen',
    },
  ];

  const manifestoRows = [
    {
      num: '07',
      title: '24/7 Generator Backup',
      metric: 'Dedicated Generator',
      detail: 'Full-capacity on-site generator backup keeps room lighting, charging sockets, and Wi-Fi routers uninterrupted through every city power cut.',
    },
    {
      num: '08',
      title: '24/7 Perimeter Security',
      metric: 'HD CCTV · Gated Access',
      detail: 'Round-the-clock multi-angle camera monitoring spans main entries, residential corridors, and covered two-wheeler parking with resident-only access.',
    },
    {
      num: '09',
      title: '5-Min Walk to Cyber Towers',
      metric: 'Street No. 6 · Opp. ITR',
      detail: 'Calm Chanda Naik Nagar lane—step outside and walk straight to Cyber Towers, HITEC Metro, and major tech campuses.',
      mapHref: 'https://maps.google.com/?q=StaySync+PG+Madhapur+Hyderabad',
    },
    {
      num: '10',
      title: 'Direct Owner Agreement',
      metric: '0% Brokerage · Fair Exit',
      detail: 'Sign directly with on-site management. Zero agent fees, documented check-in room condition, and transparent deposit refunds.',
    },
  ];

  const scrollToChapter = (idx: number) => {
    const el = chapterRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const progressRatio = (activeChapter + 1) / chapters.length;
  const currentDesktop = chapters[activeChapter] || chapters[0];
  const currentMobile = chapters[mobileChapter] || chapters[0];

  return (
    <section
      id="amenities"
      className="pg-paper scroll-mt-16 border-t border-[#E5DFD5] relative overflow-x-clip"
    >
      <WatermarkResidenceCrest />

      {/* ── OPENING EDITORIAL HEADER ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-12 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#E4DDD2]">
          <div className="max-w-3xl">
            <h2
              className="font-playfair font-semibold text-[#0D1F17] leading-[1.02] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.05rem, 3.8vw, 3.25rem)' }}
            >
              Ten Essentials.{' '}
              <span className="font-normal italic text-[#8A6B2D]">All Covered.</span>
            </h2>
          </div>

          <p className="font-manrope text-[#2E4037] text-xs sm:text-[14.5px] leading-relaxed max-w-md lg:text-right font-medium">
            Scroll through the residence. Every essential below is real, maintained with strict daily discipline, and permanently included in your rent.
          </p>
        </div>
      </div>

      {/* ── DESKTOP VIEWPORT-SYNCED CINEMA (01–06 · 1:1 LOCKED TO CHAPTER IN VIEW) ── */}
      <div
        ref={cinemaRef}
        className="hidden lg:block relative z-10 max-w-7xl mx-auto px-8 lg:px-12 pb-12"
      >
        <div className="grid grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* LEFT 5 COLS: Open Editorial Chapters */}
          <div className="col-span-5 relative pl-8">
            {/* Synchronized Vertical Hairline Progress Thread */}
            <div className="absolute left-0 top-12 bottom-12 w-[2px] bg-[#ECE6DC]">
              <motion.div
                animate={{ scaleY: progressRatio }}
                transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                className="w-full h-full bg-[#8A6B2D] origin-top"
              />
            </div>

            {chapters.map((ch, idx) => {
              const isFocused = activeChapter === idx;
              return (
                <div
                  key={ch.num}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => scrollToChapter(idx)}
                  className={`min-h-[42vh] py-6 flex flex-col justify-center cursor-pointer transition-all duration-400 ${isFocused
                      ? 'opacity-100 translate-x-1.5'
                      : 'opacity-40 hover:opacity-75 translate-x-0'
                    }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="font-playfair italic font-medium text-2xl text-[#8A6B2D] tabular-nums leading-none">
                      {ch.num}
                    </span>
                    <span
                      className={`h-px bg-[#8A6B2D] transition-all duration-400 ${isFocused ? 'w-11' : 'w-5'
                        }`}
                    />
                    <span className="font-manrope text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#166534]">
                      {ch.metric}
                    </span>
                  </div>

                  <h3
                    className="font-playfair font-semibold text-[#0D1F17] leading-[1.05] tracking-[-0.02em]"
                    style={{ fontSize: 'clamp(1.65rem, 2.4vw, 2.25rem)' }}
                  >
                    {ch.title}{' '}
                    <span className="block font-normal italic text-[#8A6B2D]">
                      {ch.italic}
                    </span>
                  </h3>

                  <p className="font-manrope text-sm text-[#2E4037] mt-3.5 leading-relaxed max-w-md font-normal">
                    {ch.copy}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E6E0D6] flex items-center gap-7 max-w-md font-manrope">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6E6352]">
                        {ch.statA.label}
                      </div>
                      <div className="text-sm font-extrabold text-[#0D1F17] mt-0.5">
                        {ch.statA.value}
                      </div>
                    </div>
                    <div className="w-px h-7 bg-[#E4DDD2]" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6E6352]">
                        {ch.statB.label}
                      </div>
                      <div className="text-sm font-extrabold text-[#166534] mt-0.5">
                        {ch.statB.value}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT 7 COLS: Sticky Shutter-Wipe Photographic Stage (Locked 1:1 to activeChapter) */}
          <div className="col-span-7 sticky top-20">
            <div className="relative h-[62vh] max-h-[520px] min-h-[400px] w-full overflow-hidden bg-[#F4F1EB] border border-[#E5DFD5] shadow-[0_28px_70px_-24px_rgba(13,31,23,0.18)]">
              {/* Top Horizontal Scroll Progress Hairline */}
              <div className="absolute top-0 inset-x-0 h-[3px] bg-black/10 z-30">
                <motion.div
                  animate={{ scaleX: progressRatio }}
                  transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                  className="h-full w-full bg-[#8A6B2D] origin-left"
                />
              </div>

              {/* Preloaded Architectural Images with Smooth Directional Curtain Wipe */}
              {chapters.map((ch, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <motion.div
                    key={ch.num}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      clipPath: isActive
                        ? 'inset(0% 0% 0% 0%)'
                        : scrollDirection >= 0
                          ? 'inset(100% 0% 0% 0%)'
                          : 'inset(0% 0% 100% 0%)',
                      scale: isActive ? 1 : 1.05,
                    }}
                    transition={{
                      clipPath: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.25 },
                    }}
                    style={{ zIndex: isActive ? 10 : 1 }}
                    className="absolute inset-0 will-change-[clip-path,transform,opacity]"
                  >
                    <Image
                      src={ch.image}
                      alt={ch.imageAlt}
                      fill
                      sizes="55vw"
                      className="object-cover"
                      priority={idx < 2}
                    />
                  </motion.div>
                );
              })}

              {/* Bottom Floating Editorial Indicator Bar */}
              <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between gap-4">
                <div className="bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-lg flex items-center gap-3 min-w-[230px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentDesktop.num}
                      initial={{ opacity: 0.2, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0.2, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-baseline gap-3"
                    >
                      <span className="font-playfair italic font-semibold text-xl text-[#8A6B2D] tabular-nums">
                        {currentDesktop.num}
                      </span>
                      <span className="font-manrope text-xs font-extrabold text-[#0D1F17]">
                        {currentDesktop.metric}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Quick Jump Buttons */}
                <div className="bg-white/95 backdrop-blur-md px-2 py-1.5 shadow-lg flex items-center gap-1">
                  {chapters.map((ch, idx) => {
                    const isCurrent = activeChapter === idx;
                    return (
                      <button
                        key={ch.num}
                        type="button"
                        onClick={() => scrollToChapter(idx)}
                        className={`px-2.5 py-1 font-manrope text-[11px] font-extrabold tabular-nums transition-colors cursor-pointer ${isCurrent
                            ? 'bg-[#0D1F17] text-white'
                            : 'text-[#4A5D54] hover:text-[#0D1F17]'
                          }`}
                      >
                        {ch.num}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE & TABLET FULL-BLEED EDITORIAL REEL (01–06) ── */}
      <div className="lg:hidden relative z-10 pb-10">
        <div className="px-4 sm:px-8 flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-4">
          {chapters.map((ch, idx) => {
            const active = mobileChapter === idx;
            return (
              <button
                key={ch.num}
                type="button"
                onClick={() => setMobileChapter(idx)}
                className={`px-3 py-2 font-manrope text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border ${active
                    ? 'bg-[#0D1F17] text-white border-[#0D1F17]'
                    : 'bg-white text-[#35483F] border-[#E4DDD2]'
                  }`}
              >
                {ch.num} · {ch.metric}
              </button>
            );
          })}
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F1EB]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMobile.num}
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.04 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={currentMobile.image}
                alt={currentMobile.imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="px-4 sm:px-8 pt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMobile.num}
              initial={{ opacity: 0.25, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.25, y: -6 }}
              transition={{ duration: 0.24 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-playfair italic text-lg text-[#8A6B2D] tabular-nums">
                  {currentMobile.num} / 06
                </span>
                <span className="font-manrope text-xs font-extrabold text-[#166534]">
                  {currentMobile.metric}
                </span>
              </div>
              <h3 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#0D1F17] leading-tight">
                {currentMobile.title}{' '}
                <span className="italic font-normal text-[#8A6B2D]">
                  {currentMobile.italic}
                </span>
              </h3>
              <p className="font-manrope text-xs sm:text-sm text-[#2E4037] mt-2 leading-relaxed">
                {currentMobile.copy}
              </p>
              <div className="mt-4 pt-3 border-t border-[#ECE7DE] flex items-center justify-between gap-4 font-manrope text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-[#0D1F17]">{currentMobile.statA.value}</span>
                  <span className="text-[#CFC7BA]">·</span>
                  <span className="font-bold text-[#166534]">{currentMobile.statB.value}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileChapter((p) => (p === 5 ? 0 : p + 1))}
                  className="font-extrabold text-[#8A6B2D] shrink-0 cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── PART II: MONUMENTAL FULL-BLEED INK-CURTAIN MANIFESTO (07–10) ── */}
      <div className="relative z-10 border-t border-[#E4DDD2] mt-2">
        {manifestoRows.map((row) => {
          const inverted = activeManifesto === row.num;
          return (
            <div
              key={row.num}
              onMouseEnter={() => setActiveManifesto(row.num)}
              onMouseLeave={() => setActiveManifesto(null)}
              onClick={() =>
                setActiveManifesto((prev) => (prev === row.num ? null : row.num))
              }
              className="relative border-b border-[#E4DDD2] overflow-hidden cursor-pointer select-none"
            >
              <div
                className={`absolute inset-0 bg-[#0B1D16] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none ${inverted ? 'scale-y-100' : 'scale-y-0'
                  }`}
              />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-8 items-center">
                <div className="lg:col-span-6 flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={`font-playfair italic font-medium text-xl sm:text-2xl tabular-nums transition-colors duration-400 ${inverted ? 'text-[#E5C573]' : 'text-[#A89B86]'
                      }`}
                  >
                    {row.num}
                  </span>
                  <h4
                    className={`font-playfair font-semibold leading-tight transition-all duration-500 ${inverted
                        ? 'text-white translate-x-2'
                        : 'text-[#0D1F17] translate-x-0'
                      }`}
                    style={{ fontSize: 'clamp(1.45rem, 2.4vw, 2.15rem)' }}
                  >
                    {row.title}
                  </h4>
                </div>

                <div className="lg:col-span-4 pl-9 sm:pl-10 lg:pl-0">
                  <p
                    className={`font-manrope text-[13px] leading-relaxed transition-colors duration-400 ${inverted ? 'text-[#CFE0D8]' : 'text-[#3A4D44]'
                      }`}
                  >
                    {row.detail}
                  </p>
                </div>

                <div className="lg:col-span-2 pl-9 sm:pl-10 lg:pl-0 flex lg:flex-col lg:items-end items-center justify-between gap-1">
                  <span
                    className={`font-manrope text-[11px] font-extrabold uppercase tracking-[0.1em] transition-colors duration-400 ${inverted ? 'text-[#E5C573]' : 'text-[#166534]'
                      }`}
                  >
                    {row.metric}
                  </span>
                  {row.mapHref && (
                    <a
                      href={row.mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`font-manrope text-xs font-bold underline underline-offset-4 transition-colors duration-300 ${inverted
                          ? 'text-white hover:text-[#E5C573]'
                          : 'text-[#8A6B2D] hover:text-[#0D1F17]'
                        }`}
                    >
                      Open Map →
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── QUIET EDITORIAL CLOSING SIGNATURE ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-playfair italic text-[#0D1F17] text-base sm:text-lg text-center sm:text-left">
          Ten standards. Maintained every morning across every suite —{' '}
          <span className="not-italic font-semibold text-[#166534]">without exception.</span>
        </p>

        <div className="flex items-center gap-4 font-manrope text-[11px] font-bold tracking-[0.12em] uppercase shrink-0">
          <span className="text-[#0D1F17]">10 / 10 Included</span>
          <span className="w-px h-3.5 bg-[#D4C9B8]" />
          <span className="text-[#166534]">₹0 Hidden Charges</span>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════════
   STAYSYNC PG REDESIGNED LANDING PAGE
═══════════════════════════════════════════════════════════════════════════════ */
export default function PgPublicPage() {
  const [isAcGlobal, setIsAcGlobal] = useState(true);
  const [photoAngleByRoom, setPhotoAngleByRoom] = useState<{ [roomId: string]: 'bedroom' | 'washroom' | 'storage' }>({
    r2: 'bedroom',
    r3: 'bedroom',
    r4: 'bedroom',
  });

  const [activeFoodIndex, setActiveFoodIndex] = useState(0);
  const foodScrollRef = useRef<HTMLDivElement | null>(null);

  const scrollToFood = (idx: number) => {
    setActiveFoodIndex(idx);
    if (foodScrollRef.current) {
      const cardWidth = foodScrollRef.current.clientWidth * 0.88;
      foodScrollRef.current.scrollTo({
        left: idx * cardWidth,
        behavior: 'smooth',
      });
    }
  };

  const [activeRoomNavIndex, setActiveRoomNavIndex] = useState(1);

  const [showVisitModal, setShowVisitModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [selectedRoomForVisit, setSelectedRoomForVisit] = useState('2-Sharing Room');
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [visitDay, setVisitDay] = useState<'Today' | 'Tomorrow' | 'This Weekend' | 'Pick Date'>('Tomorrow');
  const [visitSlot, setVisitSlot] = useState<'Morning (10–1)' | 'Afternoon (1–5)' | 'Evening (5–8)'>('Evening (5–8)');
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [tenantName, setTenantName] = useState('');
  const [targetRoomName, setTargetRoomName] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [savingsHorizon, setSavingsHorizon] = useState<1 | 6 | 12 | 24>(12);
  const contactPhone = '8686113435';
  const [navScrolled, setNavScrolled] = useState(false);
  const { scrollYProgress: pageScrollY } = useScroll();
  const navProgress = useSpring(pageScrollY, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 3 Curated Hero Slides */
  const slides = [
    {
      image: '/pg/rooms/hero-luxury-bedroom.jpg',
      tag: 'The Living Experience',
      headline: [
        { text: 'A Better Place', accent: false },
        { text: 'to Call Home.', accent: true },
      ],
      sub: 'Thoughtfully managed accommodation for working professionals in the heart of Madhapur. 2, 3 & 4-sharing AC and non-AC options with daily housekeeping.',
      cta1: { label: 'Explore Rooms', href: '#rooms' },
      cta2: { label: 'Book a Visit', action: 'visit' as const },
      pos: '70% 30%',
    },
    {
      image: '/pg/gallery/hero-luxury-dining.jpg',
      tag: 'The Food Experience',
      headline: [
        { text: 'Good Food.', accent: false },
        { text: 'Every Single Day.', accent: true },
      ],
      sub: 'Three thoughtfully prepared meals, homestyle comfort and separate pure vegetarian cooking arrangements with weekly chicken and egg specials.',
      cta1: { label: 'Explore Our Dining', href: '#food' },
      cta2: { label: 'Book a Visit', action: 'visit' as const },
      pos: '65% 22%',
    },
    {
      image: '/pg/rooms/hero-luxury-facility.jpg',
      tag: 'The StaySync Promise',
      headline: [
        { text: 'More Living.', accent: false },
        { text: 'Fewer Worries.', accent: true },
      ],
      sub: 'Thoughtfully managed living, with the essentials already taken care of: ₹0 electricity bills, 24/7 power backup, dual 200 Mbps fibre per floor, and CCTV security.',
      cta1: { label: 'Discover StaySync', href: '#amenities' },
      cta2: { label: 'Schedule a Visit', action: 'visit' as const },
      pos: '70% 28%',
    },
  ];

  const advance = useCallback(() => {
    setCurrentSlide((c) => {
      const next = (c + 1) % slides.length;
      setPrevSlide(c);
      setIsTransitioning(true);
      setTimeout(() => {
        setPrevSlide(null);
        setIsTransitioning(false);
      }, 900);
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (userPaused) return;
    timerRef.current = setInterval(advance, 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [advance, userPaused]);

  const goTo = (i: number) => {
    if (isTransitioning || i === currentSlide) return;
    setUserPaused(true);
    if (timerRef.current) clearInterval(timerRef.current);
    setIsTransitioning(true);
    setPrevSlide(currentSlide);
    setCurrentSlide(i);
    setTimeout(() => {
      setPrevSlide(null);
      setIsTransitioning(false);
    }, 900);
    setTimeout(() => setUserPaused(false), 8000);
  };

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const d = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(d) > 48) {
      goTo(d > 0 ? (currentSlide + 1) % slides.length : (currentSlide - 1 + slides.length) % slides.length);
    }
    touchStartX.current = null;
  };

  const openWA = (room?: string) => {
    setTargetRoomName(room || '');
    setShowWhatsAppModal(true);
  };

  const handleWARedirect = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const n = tenantName.trim();
    const msg = n
      ? (targetRoomName
        ? `Hello! My name is ${n}. I am interested in the ${targetRoomName} at StaySync Premium Men's PG. Please share the pricing and current availability.`
        : `Hello! My name is ${n}. I am interested in StaySync Premium Men's PG in Madhapur. Please share available room options and pricing.`)
      : (targetRoomName
        ? `Hello! I would like to check availability and pricing for ${targetRoomName} at StaySync Premium Men's PG.\n\nMy name is: `
        : `Hello! I am interested in StaySync Premium Men's PG, Madhapur. Please share details.\n\nMy name is: `);
    window.open(`https://wa.me/918686113435?text=${encodeURIComponent(msg)}`, '_blank');
    setShowWhatsAppModal(false);
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitSubmitted(true);
    const chosenWhen =
      visitDay === 'Pick Date' && visitDate
        ? `${visitDate} (${visitSlot})`
        : `${visitDay} · ${visitSlot}`;
    const msg = `Hello! My name is ${visitName || 'Prospective Resident'}.\nI would like to confirm my Guest Visit Pass at StaySync Premium Men's PG, Madhapur.\n\nGuest Name: ${visitName}\nWhatsApp: +91 ${visitPhone}\nPreferred Suite: ${selectedRoomForVisit} (${isAcGlobal ? 'AC · ₹0 Power' : 'Non-AC'})\nArrival Window: ${chosenWhen}`;
    window.open(`https://wa.me/918686113435?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const commonFeatures = [
    '₹0 electricity bills — 100% free power',
    '24/7 dedicated generator power backup',
    'Attached western washroom with hot geyser',
    'Personal lockable wooden wardrobes',
    'Dual 200 Mbps fibre Wi-Fi on every floor',
    'Daily room cleaning & sanitization',
    '3-time homestyle meals & laundry access',
    '24/7 high-definition CCTV security',
  ];

  const rooms = [
    {
      id: 'r2',
      sharing: 2,
      tier: 'Executive Sanctuary',
      title: '2-Sharing Room',
      shortTitle: '2-Share',
      tag: 'Executive Choice',
      shortTag: 'Executive',
      badgeClass: 'bg-[#D4A843] text-[#0A1F17]',
      subtitle: 'Maximum personal quiet, generous floor clearance, and dedicated desk space for deep focus.',
      mobileSubtitle: 'Max Quiet & Desk',
      tagline: 'Engineered for Senior Devs & Tech Leads',
      type: 'AC & Non-AC Available',
      avail: 'Only 2 Beds Left',
      shortAvail: '2 Left',
      availStatus: 'urgent',
      image: '/pg/rooms/2-share.jpg',
      photos: {
        bedroom: '/pg/rooms/2-share.jpg',
        washroom: '/pg/gallery/washroom.jpg',
        storage: '/pg/rooms/real-suite-bed.jpg',
      },
      angleLabels: {
        bedroom: 'Twin Beds & Clearance',
        washroom: 'Attached Western Washroom',
        storage: 'Wardrobe & Desk Zone',
      },
      idealFor: 'Senior Developers, Leads & Remote Execs needing silence',
      spaceClearance: 'Spacious Twin Layout · Generous Walkways',
      highlights: [
        'Spacious twin layout with generous walkway clearance',
        'Personal full-height lockable wooden wardrobe with key',
        'Attached private western washroom with 24/7 hot geyser',
        'Quiet study corner with space for private desk setup',
      ],
      mobileHighlights: [
        'Attached Private Bath + Hot Geyser',
        'Full-Height Personal Wardrobe',
        'Quiet Corner with Desk Clearance',
      ],
      quickPerk: '₹0 Power Bills · 3 Meals Included',
      features: commonFeatures,
    },
    {
      id: 'r3',
      sharing: 3,
      tier: 'Community Flagship',
      title: '3-Sharing Room',
      shortTitle: '3-Share',
      tag: '★ Most Popular · Best Balance',
      shortTag: 'Top Choice',
      badgeClass: 'bg-[#15803D] text-white',
      featured: true,
      subtitle: 'Our most requested living layout. Ergonomic space, vibrant housemates, and unmatched comfort.',
      mobileSubtitle: 'Top Choice · Best Balance',
      tagline: 'The Exact Sweet Spot Chosen by 78% of IT Residents',
      type: 'AC & Non-AC Available',
      avail: 'Filling Fast · Move-in Ready',
      shortAvail: 'Filling Fast',
      availStatus: 'popular',
      image: '/pg/rooms/3-share.jpg',
      photos: {
        bedroom: '/pg/rooms/3-share.jpg',
        washroom: '/pg/gallery/washroom.jpg',
        storage: '/pg/rooms/real-suite-interior.jpg',
      },
      angleLabels: {
        bedroom: 'Tri-Bed Center Aisle',
        washroom: 'Attached Western Washroom',
        storage: 'Personal Secure Lockers',
      },
      idealFor: 'Software Engineers, Techies & Ambitious Peers',
      spaceClearance: 'Ergonomic Center Aisle · High Cross-Airflow',
      highlights: [
        'Tri-bed ergonomic layout with wide center aisle',
        'Full personal wooden wardrobe with lock & key',
        'Attached private western washroom with 24/7 hot geyser',
        'Wide sunlit window with continuous fresh cross-ventilation',
      ],
      mobileHighlights: [
        'Attached Private Bath + Hot Geyser',
        'Personal Wooden Wardrobe',
        'Wide Sunlit Window Ventilation',
      ],
      quickPerk: '₹0 Power Bills · 3 Meals Included',
      features: commonFeatures,
    },
    {
      id: 'r4',
      sharing: 4,
      tier: 'Essential Value Pod',
      title: '4-Sharing Room',
      shortTitle: '4-Share',
      tag: 'Smart Budget Living',
      shortTag: 'Smart Value',
      badgeClass: 'bg-[#0A1F17] text-white',
      subtitle: 'High-standard executive living at our most accessible monthly cost with zero compromises.',
      mobileSubtitle: 'Smart Saver · Max Value',
      tagline: 'Full Luxury Amenities at Hyderabad’s Lowest Rate',
      type: 'AC & Non-AC Available',
      avail: 'Immediate Move-in Available',
      shortAvail: 'Avail Now',
      availStatus: 'ready',
      image: '/pg/rooms/4-share.jpg',
      photos: {
        bedroom: '/pg/rooms/4-share.jpg',
        washroom: '/pg/gallery/washroom.jpg',
        storage: '/pg/rooms/real-suite-bed.jpg',
      },
      angleLabels: {
        bedroom: '4-Bed Living Space',
        washroom: 'Attached Western Washroom',
        storage: 'Individual Secure Storage',
      },
      idealFor: 'New Tech Hires, Career Starters & Budget Savers',
      spaceClearance: 'Designated Corner Bed Layout · Space Optimised',
      highlights: [
        'Spacious 4-bed plan with designated individual corners',
        'Personal lockable wooden storage for each resident',
        'Attached private western washroom with 24/7 hot geyser',
        'Full 24/7 power backup & high-speed Wi-Fi access',
      ],
      mobileHighlights: [
        'Attached Private Bath + Hot Geyser',
        'Lockable Personal Storage',
        '24/7 Power Backup + 200 Mbps',
      ],
      quickPerk: '₹0 Power Bills · 3 Meals Included',
      features: commonFeatures,
    },
  ];

  const meals = [
    {
      id: 'm-breakfast',
      meal: 'Breakfast',
      time: '7:30 AM – 10:00 AM',
      tag: 'Morning Tiffin',
      badgeClass: 'bg-[#E5BE5E] text-[#0A1F17]',
      title: 'Crispy South Indian Breakfast',
      subtitle: 'Daily morning tiffin prepared piping hot with authentic home-cooked flavor and freshness.',
      image: '/pg/gallery/wada.jpg',
      items: [
        'Hot Idli, Crispy Wada & Ghee Dosas',
        'Puri Bhaji, Upma, Poha & Mysore Bonda',
        'Hot sambar & 2 daily fresh coconut/tomato chutneys',
      ],
      quickPerk: 'Served fresh every morning from 7:30 AM',
      pill: 'Daily Fresh Tiffin',
    },
    {
      id: 'm-lunch',
      meal: 'Lunch',
      time: '12:30 PM – 3:00 PM',
      tag: 'Executive Thali',
      badgeClass: 'bg-[#25D366] text-white',
      title: 'Homestyle Executive Thali',
      subtitle: 'Wholesome, balanced afternoon nutrition engineered for Madhapur IT professionals.',
      image: '/pg/gallery/hero-luxury-dining.jpg',
      items: [
        'Steamed Sona Masoori Rice & Slow-Cooked Dal',
        'Daily seasonal vegetable curry & rasam/sambar',
        'Thick curd, homemade papad & fresh pickle',
      ],
      quickPerk: 'Free morning Dabba / Lunchbox packing for office goers',
      pill: 'Free Office Dabba Service',
    },
    {
      id: 'm-dinner',
      meal: 'Dinner',
      time: '7:30 PM – 10:00 PM',
      tag: 'Gourmet Special',
      badgeClass: 'bg-[#D4A843] text-[#0A1F17]',
      title: 'Wholesome Night Dinner',
      subtitle: 'Hearty evening comfort food with rotating non-veg specials and dedicated pure veg cooking.',
      image: '/pg/gallery/chicken-curry.jpg',
      items: [
        'Fresh handmade phulkas & steamed rice',
        '2× chicken curries & 3× egg curries weekly',
        '100% separate cookware for vegetarians (Paneer & Mushroom)',
      ],
      quickPerk: 'Dedicated pure veg cookware & separate cooking guaranteed',
      pill: 'Separate Veg Cookware',
    },
  ];

  const amenities = [
    { icon: Zap, num: 1, label: 'Free Electricity', desc: 'Zero power bills. We bear 100% of your power consumption with no surprise meter charges.' },
    { icon: Wifi, num: 2, label: 'Dual 200 Mbps Wi-Fi', desc: 'Two enterprise-grade routers per floor engineered for uninterrupted Zoom meetings and remote work.' },
    { icon: ShieldCheck, num: 3, label: '24/7 Power Continuity', desc: 'Dedicated full-building generator backup ensuring uninterrupted power across every suite.' },
    { icon: Bath, num: 4, label: 'Attached Washrooms', desc: 'Private western washroom inside every single room with continuous hot water geyser connection.' },
    { icon: Sparkles, num: 5, label: 'Daily Sanitization', desc: 'Bedrooms, attached washrooms, and common corridors swept, mopped, and sanitized every day.' },
    { icon: UtensilsCrossed, num: 6, label: '3 Fresh Daily Meals', desc: 'Wholesome breakfast, packed lunch, and hot dinner with rotating non-veg and dedicated veg cooking.' },
  ];

  const marqueeItems = [
    { icon: SvgElectricity, title: '₹0 Electricity Bills', sub: '100% Included Free' },
    { icon: SvgMeals, title: '3 Homestyle Meals', sub: 'Breakfast, Lunch & Dinner' },
    { icon: SvgVegCooking, title: 'Pure Veg Cooking', sub: 'Dedicated Separate Utensils' },
    { icon: SvgWifi, title: 'Dual 200 Mbps Fiber', sub: 'Two Routers Per Floor' },
    { icon: SvgPowerBackup, title: '24/7 Power Continuity', sub: 'Dedicated Generator Backup' },
    { icon: SvgWashroom, title: 'Attached Washrooms', sub: 'Hot Water Geyser in Room' },
    { icon: SvgSanitization, title: 'Daily Sanitization', sub: 'Professional Housekeeping' },
    { icon: SvgMadhapur, title: 'Madhapur Prime Hub', sub: '5 Min to Cyber Towers' },
    { icon: SvgSecurity, title: '24/7 CCTV Security', sub: 'Full Property Coverage' },
    { icon: SvgLaundry, title: 'Washing Machines', sub: 'Free Laundry Access' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0D1F17] font-jakarta selection:bg-[#D4A843]/25 antialiased overflow-x-clip">

      {/* ══════════════════════════════════════════════════════════════════════
          1. MINIMAL CENTERED-LOGO EDITORIAL NAVBAR (Morphs to Floating Glass Capsule)
      ══════════════════════════════════════════════════════════════════════ */}
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${navScrolled ? 'pt-3 px-3 sm:px-6' : 'pt-0 px-0'
          }`}
      >
        <nav
          className={`relative mx-auto overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${navScrolled
              ? 'max-w-5xl rounded-full bg-white/90 backdrop-blur-xl border border-[#DDD5C8] shadow-[0_14px_40px_-14px_rgba(10,31,23,0.18)]'
              : 'max-w-full rounded-none bg-white/95 backdrop-blur-md border-b border-[#E6DFD5]'
            }`}
        >
          {/* Continuous Razor-Thin Bronze Scroll Progress Thread */}
          <motion.div
            style={{ scaleX: navProgress }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8A6B2D] origin-left pointer-events-none"
          />

          <div
            className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 grid grid-cols-[1fr_auto_1fr] gap-2 items-center transition-all duration-500 ${navScrolled ? 'h-14' : 'h-[76px]'
              }`}
          >
            {/* LEFT ZONE: Minimal Links (Desktop) · Clean Menu Trigger (Mobile) */}
            <div className="flex items-center">
              <div className="hidden lg:flex items-center gap-7 font-manrope text-[13px] font-semibold text-[#35483F]">
                {[
                  ['#rooms', 'Rooms'],
                  ['#food', 'Dining'],
                  ['#amenities', 'Essentials'],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="relative py-1 group hover:text-[#0D1F17] transition-colors"
                  >
                    {label}
                    <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#8A6B2D] group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 py-1.5 px-2.5 rounded-full text-[#0D1F17] hover:bg-[#F5F2EC] transition-colors cursor-pointer"
                aria-label="Open Navigation"
              >
                <Menu className="w-5 h-5" />
                <span className="font-manrope text-xs font-bold hidden sm:inline">Menu</span>
              </button>
            </div>

            {/* CENTER ZONE: Iconic Centered StaySync Emblem & Editorial Wordmark */}
            <div className="flex items-center justify-center">
              <Link
                href="/pg"
                className="inline-flex items-center gap-2.5 group shrink-0"
              >
                <div
                  className={`rounded-xl bg-[#0B1D16] flex items-center justify-center transition-all duration-500 group-hover:scale-105 ${navScrolled ? 'w-8 h-8 p-1.5' : 'w-9 h-9 p-1.5 shadow-sm'
                    }`}
                >
                  <Image
                    src="/logo.png"
                    alt="StaySync"
                    width={26}
                    height={26}
                    className="object-contain w-full h-full"
                  />
                </div>
                <span
                  className={`font-playfair font-semibold text-[#0D1F17] tracking-[-0.02em] leading-none transition-all duration-500 ${navScrolled ? 'text-xl' : 'text-2xl'
                    }`}
                >
                  StaySync
                </span>
              </Link>
            </div>

            {/* RIGHT ZONE: Clean Links + Single Refined Primary Action */}
            <div className="flex items-center justify-end gap-5 sm:gap-6">
              <div className="hidden lg:flex items-center gap-6 font-manrope text-[13px] font-semibold text-[#35483F]">
                {[
                  ['/pg/gallery', 'Gallery'],
                  ['#contact', 'Contact'],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="relative py-1 group hover:text-[#0D1F17] transition-colors"
                  >
                    {label}
                    <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#8A6B2D] group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowVisitModal(true)}
                className={`rounded-full bg-[#0B1D16] hover:bg-[#16382A] text-white font-manrope font-bold transition-all duration-300 cursor-pointer shrink-0 active:scale-95 ${navScrolled
                    ? 'px-4 py-1.5 text-xs'
                    : 'px-4 sm:px-5 py-2 text-xs shadow-sm'
                  }`}
              >
                Book Visit
              </button>
            </div>
          </div>
        </nav>

        {/* Smooth Framer Motion Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-50 lg:hidden"
            >
              <div
                className="fixed inset-0 bg-[#081510]/55 backdrop-blur-sm"
                onClick={() => setMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 340, damping: 34 }}
                className="fixed top-0 left-0 bottom-0 w-80 max-w-[84vw] bg-white border-r border-[#E5DFD5] flex flex-col z-10 shadow-2xl p-6"
              >
                <div className="flex items-center justify-between pb-5 border-b border-[#ECE7DE]">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#0B1D16] p-1.5 flex items-center justify-center">
                      <Image src="/logo.png" alt="StaySync" width={22} height={22} className="object-contain" />
                    </div>
                    <span className="font-playfair font-semibold text-xl text-[#0D1F17]">
                      StaySync
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-[#4A5D54] hover:text-[#0D1F17] cursor-pointer"
                    aria-label="Close Navigation"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 py-8 space-y-5 font-playfair font-semibold text-2xl text-[#0D1F17]">
                  {[
                    ['#rooms', 'Rooms & Rates'],
                    ['#food', 'Homestyle Dining'],
                    ['#amenities', 'Ten Essentials'],
                    ['#video-tour', 'Video Walkthrough'],
                    ['/pg/gallery', 'Photo Gallery'],
                    ['#contact', 'Location & Contact'],
                  ].map(([href, label]) => (
                    <a
                      key={href}
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between group hover:text-[#8A6B2D] transition-colors"
                    >
                      <span>{label}</span>
                      <span className="font-manrope text-sm text-[#8A6B2D] opacity-0 group-hover:opacity-100 transition-opacity">
                        →
                      </span>
                    </a>
                  ))}
                </div>

                <div className="pt-5 border-t border-[#ECE7DE] space-y-2.5 font-manrope">
                  <a
                    href={`tel:${contactPhone}`}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-[#D4C9B8] font-bold text-xs text-[#0D1F17]"
                  >
                    Call +91 {contactPhone}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setShowVisitModal(true);
                    }}
                    className="w-full py-3 rounded-full bg-[#0B1D16] text-white font-bold text-xs cursor-pointer"
                  >
                    Book a Visit in Person
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 bg-white shadow-[0_24px_60px_-15px_rgba(7,24,18,0.34)]">
        {/* ══════════════════════════════════════════════════════════════════════
          3. HERO — Full-Bleed 3-Slide Carousel with Double Layer Wavy Edge
      ══════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative w-full overflow-hidden"
          style={{ minHeight: 'calc(100vh - 76px)' }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* Carousel Slide Images */}
          {slides.map((slide, i) => {
            const isCur = i === currentSlide;
            const isPrv = i === prevSlide;
            return (
              <div
                key={slide.image}
                className="absolute inset-0 transition-opacity duration-[900ms] ease-in-out"
                style={{
                  opacity: isCur ? 1 : isPrv ? 0 : 0,
                  zIndex: isCur ? 2 : isPrv ? 1 : 0,
                }}
              >
                <Image
                  src={slide.image}
                  alt={slide.tag}
                  fill
                  priority={i === 0}
                  className="object-cover brightness-[1.03] contrast-[1.02] saturate-[1.04]"
                  style={{ objectPosition: slide.pos }}
                  sizes="100vw"
                />
              </div>
            );
          })}

          {/* Directional Vignette Scrim: Focused on the left behind typography while keeping the right 60% of the photograph crystal clear & bright */}
          <div
            className="absolute inset-0 z-[3] pointer-events-none"
            style={{
              background:
                'linear-gradient(to right, rgba(4,14,10,0.88) 0%, rgba(4,14,10,0.62) 36%, rgba(4,14,10,0.12) 60%, transparent 80%)',
            }}
          />
          <div
            className="absolute inset-0 z-[3] pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(4,14,10,0.7) 0%, transparent 26%)',
            }}
          />

          {/* Foreground Content */}
          <div
            className="relative z-[4] w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 flex flex-col justify-center flex-1"
            style={{ minHeight: 'calc(100vh - 120px)' }}
          >
            {/* Headline & CTAs (Rock-Solid Stability, Zero Blinking or Jumping) */}
            <div
              className="py-16 sm:py-20 lg:py-24 my-auto max-w-xl lg:max-w-2xl"
            >
              {/* Staggered Serif Headline */}
              <div className="space-y-1 mb-6">
                {slides[currentSlide].headline.map((line, li) => (
                  <div
                    key={li}
                    className="py-0.5"
                  >
                    <h1
                      className="font-cormorant font-bold text-white leading-[1.04] tracking-tight block whitespace-normal sm:whitespace-nowrap transition-all duration-500"
                      style={{
                        fontSize: 'clamp(2.4rem, 5.2vw, 4.4rem)',
                        textShadow: '0 4px 28px rgba(0,0,0,0.85), 0 1px 3px rgba(0,0,0,0.9)',
                      }}
                    >
                      {line.accent ? (
                        <span className="font-normal italic text-[#E5BE5E]">
                          {line.text}
                        </span>
                      ) : (
                        line.text
                      )}
                    </h1>
                  </div>
                ))}
              </div>

              {/* Subtitle */}
              <p
                className="font-jakarta text-[#E2ECE8] leading-relaxed mb-5 max-w-xl font-normal transition-all duration-500"
                style={{
                  fontSize: 'clamp(0.95rem, 1.6vw, 1.1rem)',
                  textShadow: '0 2px 14px rgba(0,0,0,0.85)',
                }}
              >
                {slides[currentSlide].sub}
              </p>

              {/* ── Monolithic Precision Ribbon (Zero Gaps, Connected Glass Cockpit) ── */}
              {currentSlide === 1 && (
                <div className="rounded-2xl border border-[#2A664E] bg-gradient-to-r from-[#071912]/95 via-[#0C241B]/95 to-[#071912]/95 backdrop-blur-2xl shadow-2xl overflow-hidden divide-x divide-white/10 grid grid-cols-3 max-w-xl sm:max-w-2xl mb-6">
                  {/* Sector 1: Breakfast */}
                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5BE5E] group-hover:scale-125 transition-transform" />
                        <span>Breakfast</span>
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-[#8BAAA0] block mt-0.5">
                        7:30 – 10 AM
                      </span>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        Crispy Wada & Ghee Dosas
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px] font-semibold">
                      <span className="text-[#86EFAC]">Piping Hot</span>
                      <span className="text-white/60 hidden sm:inline">Daily Tiffin</span>
                    </div>
                  </div>

                  {/* Sector 2: Lunch */}
                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5BE5E] group-hover:scale-125 transition-transform" />
                        <span>Lunch</span>
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-[#8BAAA0] block mt-0.5">
                        12:30 – 3 PM
                      </span>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        Executive Thali & Dabba
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px] font-semibold">
                      <span className="text-[#86EFAC]">Office Dabba</span>
                      <span className="text-white/60 hidden sm:inline">Steamed Rice</span>
                    </div>
                  </div>

                  {/* Sector 3: Dinner */}
                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5BE5E] group-hover:scale-125 transition-transform" />
                        <span>Dinner</span>
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-semibold text-[#8BAAA0] block mt-0.5">
                        7:30 – 10 PM
                      </span>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        2× Chicken + Veg Sanctum
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px] font-semibold">
                      <span className="text-[#E5BE5E]">Separate Pot</span>
                      <span className="text-white/60 hidden sm:inline">Hot Phulkas</span>
                    </div>
                  </div>
                </div>
              )}

              {currentSlide === 0 && (
                <div className="rounded-2xl border border-[#2A664E] bg-gradient-to-r from-[#071912]/95 via-[#0C241B]/95 to-[#071912]/95 backdrop-blur-2xl shadow-2xl overflow-hidden divide-x divide-white/10 grid grid-cols-3 max-w-xl sm:max-w-2xl mb-6">
                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5BE5E]" />
                        <span>2-Sharing</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        Master Suite
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[9px] font-semibold text-[#86EFAC]">
                      AC & Non-AC
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5BE5E]" />
                        <span>3-Sharing</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        Balcony View
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[9px] font-semibold text-[#E5BE5E]">
                      Most Popular
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E5BE5E]" />
                        <span>4-Sharing</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        Smart Economy
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[9px] font-semibold text-[#86EFAC]">
                      Private Wardrobe
                    </div>
                  </div>
                </div>
              )}

              {currentSlide === 2 && (
                <div className="rounded-2xl border border-[#2A664E] bg-gradient-to-r from-[#071912]/95 via-[#0C241B]/95 to-[#071912]/95 backdrop-blur-2xl shadow-2xl overflow-hidden divide-x divide-white/10 grid grid-cols-3 max-w-xl sm:max-w-2xl mb-6">
                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E] flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-[#E5BE5E]" />
                        <span>₹0 Bills</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        100% Free Power
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[9px] font-semibold text-[#86EFAC]">
                      Zero Surcharges
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E] flex items-center gap-1.5">
                        <Wifi className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>200 Mbps</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        Dual Fiber / Floor
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[9px] font-semibold text-[#86EFAC]">
                      Work From Home
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 hover:bg-white/[0.06] transition-all flex flex-col justify-between group">
                    <div>
                      <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#E5BE5E] flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#E5BE5E]" />
                        <span>24/7 Power</span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-white mt-1.5 leading-snug">
                        24/7 Generator
                      </p>
                    </div>
                    <div className="mt-2.5 pt-1.5 border-t border-white/10 text-[9px] font-semibold text-[#86EFAC]">
                      Continuous
                    </div>
                  </div>
                </div>
              )}

              {/* Hero CTAs */}
              <div
                className="flex flex-wrap items-center gap-3.5 sm:gap-4 font-jakarta mb-7"
              >
                <a
                  href={slides[currentSlide].cta1.href}
                  className="px-8 py-4 rounded-full bg-[#E5BE5E] hover:bg-[#D4A843] text-[#0A1F17] font-extrabold text-sm flex items-center gap-2 transition-all shadow-xl shadow-[#E5BE5E]/30 hover:scale-105 active:scale-95"
                >
                  <span>{slides[currentSlide].cta1.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setShowVisitModal(true)}
                  className="px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 border border-white/40 text-white font-bold text-sm backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {slides[currentSlide].cta2.label}
                </button>
              </div>

              {/* Reassurance Trust Row with Custom SVG Icons */}
              <div
                className="flex flex-wrap items-center gap-x-5 gap-y-2.5 font-jakarta text-xs font-semibold text-white/85"
              >
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#E5BE5E]" />
                  <span>₹0 Electricity Bills Included</span>
                </span>
                <span className="text-white/30 hidden sm:inline">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Instant WhatsApp Booking</span>
                </span>
                <span className="text-white/30 hidden sm:inline">•</span>
                <a href="tel:8686113435" className="hover:text-white transition-colors underline underline-offset-2 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#E5BE5E]" />
                  <span>Call Management: +91 {contactPhone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Carousel Arrow Controls */}
          <button
            onClick={() => goTo((currentSlide - 1 + slides.length) % slides.length)}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-[5] w-12 h-12 rounded-full bg-black/35 hover:bg-black/60 border border-white/20 backdrop-blur-md text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => goTo((currentSlide + 1) % slides.length)}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-[5] w-12 h-12 rounded-full bg-black/35 hover:bg-black/60 border border-white/20 backdrop-blur-md text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* ── ORGANIC DOUBLE-LAYER WAVY BOTTOM EDGE (Flows seamlessly into Marquee Ribbon) ── */}
          <div className="absolute bottom-0 left-0 right-0 z-[6] pointer-events-none" style={{ lineHeight: 0 }}>
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: 'block', width: '100%', height: '90px' }}
            >
              {/* Soft gold accented wave undertone */}
              <path
                d="M0,32 C200,90 420,10 640,55 C860,100 1100,20 1440,65 L1440,120 L0,120 Z"
                fill="rgba(229,190,94,0.18)"
              />
              {/* Solid deep emerald wave flowing into marquee */}
              <path
                d="M0,50 C180,105 380,25 600,70 C820,115 1060,35 1440,80 L1440,120 L0,120 Z"
                fill="#0A1F17"
              />
            </svg>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════════
          4. MARQUEE CREDENTIALS RIBBON (Executive Hallmark Cards)
      ══════════════════════════════════════════════════════════════════════ */}
        <div className="bg-[#0A1F17] relative z-[5] pt-4 pb-12 select-none overflow-hidden">
          {/* Subtle Hallmark Header */}
          <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5BE5E]">
              <Sparkles className="w-4 h-4 text-[#E5BE5E]" />
              <span>The StaySync Residence Standard</span>
            </div>
            <div className="text-xs text-[#8BAAA0] font-semibold hidden md:block">
              10 Standard Inclusions Covered With Every Monthly Stay
            </div>
          </div>

          <div className="marquee-track flex items-center w-max">
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="flex items-center shrink-0">
                {marqueeItems.map((item, i) => (
                  <div
                    key={i}
                    className="w-72 sm:w-80 rounded-2xl bg-gradient-to-br from-[#122E22] to-[#0A1E16] border border-[#23533E] hover:border-[#E5BE5E]/70 p-4 sm:p-5 mx-3.5 flex items-center gap-4 shadow-xl shadow-black/40 group transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#16382A] border border-[#2A664E] group-hover:border-[#E5BE5E]/60 flex items-center justify-center shrink-0 shadow-lg shadow-black/30 group-hover:scale-105 transition-all duration-300">
                      <item.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="font-jakarta font-extrabold text-sm sm:text-base text-white truncate block tracking-tight">
                        {item.title}
                      </span>
                      <span className="font-jakarta text-xs text-[#E5BE5E] font-semibold truncate block mt-0.5">
                        {item.sub}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Seamless Flow into Cinematic Video Reality Suite */}
          <div className="absolute -bottom-1 left-0 right-0 pointer-events-none" style={{ lineHeight: 0 }}>
            <svg
              viewBox="0 0 1440 60"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ display: 'block', width: '100%', height: '40px' }}
            >
              <path
                d="M0,35 C280,65 560,5 840,40 C1120,70 1320,15 1440,35 L1440,60 L0,60 Z"
                fill="#FAF7F2"
              />
            </svg>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
          5. THE REALITY TOUR — World-Class Interactive Walkthrough Suite
      ══════════════════════════════════════════════════════════════════════ */}
        <RealityTourSection openWA={openWA} setShowVisitModal={setShowVisitModal} />

        {/* ══════════════════════════════════════════════════════════════════════
          6. ROOMS & ACCOMMODATIONS — Separated Architectural Suite Showcase
             (Playfair Display + Manrope · Zero Emojis · Zero Generic Icons)
      ══════════════════════════════════════════════════════════════════════ */}
        <Anim
          id="rooms"
          dir="none"
          className="py-7 sm:py-10 lg:py-8 px-4 sm:px-8 lg:px-12 pg-paper scroll-mt-16 border-t border-[#E5DFD5] relative overflow-hidden"
        >
          <WatermarkSuiteFloorplan />
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* ── Editorial Header + Spring Climate Switcher (Zero Eyebrows · Zero Icons) ── */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 sm:pb-5 border-b border-[#E0D8CA]">
              <div className="max-w-2xl">
                <h2
                  className="font-playfair font-semibold text-[#0D1F17] leading-[1.03] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.8rem, 3.1vw, 2.65rem)' }}
                >
                  Curated Accommodations.{' '}
                  <span className="font-normal italic text-[#8A6B2D]">Three Tailored Tiers.</span>
                </h2>
                <p className="font-manrope text-[#2E4037] mt-1.5 text-xs sm:text-[13.5px] leading-relaxed font-medium">
                  Every suite includes ₹0 room electricity, private attached western washroom with hot geyser, three chef-prepared meals daily, and dual 200 Mbps fiber.
                </p>
              </div>

              {/* Tactile Spring Climate Switcher (Pure Typography) */}
              <div
                role="tablist"
                aria-label="Suite climate option"
                className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex items-center p-1.5 rounded-full bg-white border border-[#D4C9B8] lg:self-end shrink-0 shadow-2xs text-center"
              >
                {[
                  { ac: true, label: 'AC Suites · ₹0 Power' },
                  { ac: false, label: 'Non-AC Suites' },
                ].map((opt) => {
                  const active = isAcGlobal === opt.ac;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setIsAcGlobal(opt.ac)}
                      className={`relative px-2 sm:px-5 py-2.5 sm:py-2 rounded-full font-manrope text-[11.5px] sm:text-xs font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap ${active ? 'text-white' : 'text-[#35483F] hover:text-[#0D1F17]'
                        }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="suiteClimatePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#0B1D16]"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── MOBILE THUMB-FIRST SUITE SWITCHER (< lg) ── */}
            <div className="lg:hidden mt-4">
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-white border border-[#DCD4C6] mb-3.5">
                {rooms.map((r, i) => {
                  const active = activeRoomNavIndex === i;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveRoomNavIndex(i)}
                      className={`relative py-2.5 px-2 rounded-xl font-manrope text-xs font-extrabold transition-colors cursor-pointer ${active ? 'text-white' : 'text-[#35483F]'
                        }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobileSuiteTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-[#0B1D16]"
                        />
                      )}
                      <span className="relative z-10 block leading-tight">{r.shortTitle}</span>
                      <span
                        className={`relative z-10 block text-[10px] font-semibold mt-0.5 ${active ? 'text-[#E5C573]' : 'text-[#8A6B2D]'
                          }`}
                      >
                        {r.sharing === 3 ? 'Signature' : r.shortTag}
                      </span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const room = rooms[activeRoomNavIndex] || rooms[1];
                const idx = activeRoomNavIndex;
                const currentAngle = photoAngleByRoom[room.id] || 'bedroom';
                const currentPhoto = room.photos?.[currentAngle] || room.image;
                const isSignature = room.sharing === 3;
                const num = `0${idx + 1}`;
                const layoutText =
                  room.sharing === 2
                    ? 'Spacious Twin Clearance & Desk Zone'
                    : room.sharing === 3
                      ? 'Ergonomic Center Aisle & Airflow'
                      : 'Designated Individual Corner Layout';

                return (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={room.id}
                      initial={{ opacity: 0.3, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0.3, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={`rounded-3xl bg-white overflow-hidden shadow-[0_20px_50px_-18px_rgba(11,29,22,0.12)] ${isSignature ? 'border-2 border-[#0B1D16]' : 'border border-[#DDD4C6]'
                        }`}
                    >
                      {isSignature && (
                        <div className="h-1 w-full bg-gradient-to-r from-[#0B1D16] via-[#8A6B2D] to-[#166534]" />
                      )}

                      {/* Interactive Photo Stage */}
                      <div className="relative aspect-[16/9] bg-[#ECE7DE] overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${room.id}-${currentAngle}`}
                            initial={{ opacity: 0.4, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.4 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={currentPhoto}
                              alt={`${room.title} - ${currentAngle}`}
                              fill
                              sizes="100vw"
                              className="object-cover"
                            />
                          </motion.div>
                        </AnimatePresence>



                        {/* Pure Typography Angle Switcher */}
                        <div className="absolute bottom-3.5 inset-x-3.5 flex items-center gap-1 p-1 rounded-full bg-white/92 backdrop-blur-md shadow-md">
                          {(
                            [
                              { id: 'bedroom', label: 'Suite' },
                              { id: 'washroom', label: 'En-Suite Bath' },
                              { id: 'storage', label: 'Real View' },
                            ] as const
                          ).map((angle) => {
                            const active = currentAngle === angle.id;
                            return (
                              <button
                                key={angle.id}
                                type="button"
                                onClick={() =>
                                  setPhotoAngleByRoom((prev) => ({ ...prev, [room.id]: angle.id }))
                                }
                                className={`flex-1 py-1.5 rounded-full font-manrope text-[11px] font-bold transition-colors cursor-pointer ${active
                                    ? 'bg-[#0B1D16] text-white'
                                    : 'text-[#35483F] hover:text-[#0D1F17]'
                                  }`}
                              >
                                {angle.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Suite Details */}
                      <div className="p-4 sm:p-5">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-playfair italic text-2xl text-[#8A6B2D] tabular-nums">
                            {num}
                          </span>
                          <span
                            className={`font-manrope text-[11px] font-bold uppercase tracking-[0.12em] ${isSignature ? 'text-[#166534]' : 'text-[#8A6B2D]'
                              }`}
                          >
                            {isSignature ? 'Residents’ Signature Choice' : room.avail}
                          </span>
                        </div>

                        <h3 className="font-playfair font-semibold text-2xl text-[#0D1F17] leading-tight mt-1">
                          {room.title}
                        </h3>
                        <p className="font-manrope text-sm text-[#35483F] mt-2 leading-relaxed">
                          {room.subtitle}
                        </p>

                        {/* Clean Hairline Spec Rows */}
                        <div className="mt-3 pt-1 border-t border-[#ECE7DE] divide-y divide-[#F0ECE4] font-manrope text-xs">
                          <div className="py-2 flex items-center justify-between gap-4">
                            <span className="text-[#6E6352] font-semibold">Spatial Plan</span>
                            <span className="text-[#0D1F17] font-bold text-right">{layoutText}</span>
                          </div>
                          <div className="py-2 flex items-center justify-between gap-4">
                            <span className="text-[#6E6352] font-semibold">Personal Storage</span>
                            <span className="text-[#0D1F17] font-bold text-right">Lockable Wooden Wardrobe</span>
                          </div>
                          <div className="py-2 flex items-center justify-between gap-4">
                            <span className="text-[#6E6352] font-semibold">Bath &amp; Power</span>
                            <span className="text-[#166534] font-bold text-right">Attached Bath · ₹0 Power</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            openWA(`${room.title} (${isAcGlobal ? 'AC Suite' : 'Non-AC Suite'}) Availability & Pricing`)
                          }
                          className="mt-4 w-full py-2.5 px-5 rounded-full bg-[#0B1D16] hover:bg-[#16382A] text-white font-manrope text-xs font-bold tracking-wide transition-colors cursor-pointer"
                        >
                          Enquire {room.shortTitle} Availability →
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                );
              })()}
            </div>

            {/* ── DESKTOP: 3 CLEARLY SEPARATED LUXURY SUITE SHOWCASES (lg+) ── */}
            <div className="hidden lg:grid grid-cols-3 gap-4 xl:gap-5 mt-4 items-stretch">
              {rooms.map((room, idx) => {
                const currentAngle = photoAngleByRoom[room.id] || 'bedroom';
                const currentPhoto = room.photos?.[currentAngle] || room.image;
                const isSignature = room.sharing === 3;
                const num = `0${idx + 1}`;
                const layoutText =
                  room.sharing === 2
                    ? 'Spacious Twin Clearance & Desk Zone'
                    : room.sharing === 3
                      ? 'Ergonomic Center Aisle & Cross-Airflow'
                      : 'Designated Individual Corner Layout';

                return (
                  <motion.article
                    key={room.id}
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`group rounded-3xl bg-white overflow-hidden flex flex-col justify-between transition-shadow duration-500 ${isSignature
                        ? 'border-2 border-[#0B1D16] shadow-[0_28px_64px_-20px_rgba(11,29,22,0.18)]'
                        : 'border border-[#DCD4C6] hover:border-[#8A6B2D] shadow-[0_14px_40px_-18px_rgba(11,29,22,0.09)] hover:shadow-[0_26px_58px_-18px_rgba(11,29,22,0.15)]'
                      }`}
                  >
                    <div>
                      {/* Refined Signature Accent Hairline */}
                      <div
                        className={`h-[3px] w-full ${isSignature
                            ? 'bg-gradient-to-r from-[#0B1D16] via-[#8A6B2D] to-[#166534]'
                            : 'bg-[#8A6B2D] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                          }`}
                      />

                      {/* Full-Bleed Interactive Perspective Photo Stage */}
                      <div className="relative aspect-[16/9] bg-[#ECE7DE] overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${room.id}-${currentAngle}`}
                            initial={{ opacity: 0.4, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0.4 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={currentPhoto}
                              alt={`${room.title} - ${currentAngle}`}
                              fill
                              sizes="33vw"
                              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            />
                          </motion.div>
                        </AnimatePresence>



                        {/* Pure Typography Perspective Selector */}
                        <div className="absolute bottom-2.5 inset-x-2.5 flex items-center gap-1 p-1 rounded-full bg-white/95 backdrop-blur-md shadow-md">
                          {(
                            [
                              { id: 'bedroom', label: 'Suite' },
                              { id: 'washroom', label: 'En-Suite Bath' },
                              { id: 'storage', label: 'Real View' },
                            ] as const
                          ).map((angle) => {
                            const active = currentAngle === angle.id;
                            return (
                              <button
                                key={angle.id}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPhotoAngleByRoom((prev) => ({ ...prev, [room.id]: angle.id }));
                                }}
                                className={`flex-1 py-1.5 rounded-full font-manrope text-[11px] font-bold transition-colors cursor-pointer ${active
                                    ? 'bg-[#0B1D16] text-white'
                                    : 'text-[#35483F] hover:text-[#0D1F17]'
                                  }`}
                              >
                                {angle.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Suite Typography & Architectural Specs */}
                      <div className="p-4 xl:p-4.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="font-playfair italic font-medium text-xl text-[#8A6B2D] tabular-nums">
                              {num}
                            </span>
                            <span className="font-manrope text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8A6B2D]">
                              {isSignature ? 'Signature Tier' : room.shortTag}
                            </span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F5F2EC] border border-[#E4DDD2] font-manrope text-[10px] font-bold text-[#0D1F17]">
                            {isAcGlobal ? 'AC · ₹0 Power' : 'Non-AC'} · {room.shortAvail}
                          </span>
                        </div>

                        <h3 className="font-playfair font-semibold text-[1.35rem] text-[#0D1F17] leading-tight mt-1">
                          {room.title}
                        </h3>

                        <p className="font-manrope text-xs text-[#35483F] mt-1 leading-snug line-clamp-2">
                          {room.subtitle}
                        </p>

                        {/* 3 Hairline-Separated Suite Specifications (Zero Checkmark Icons) */}
                        <div className="mt-2.5 pt-1 border-t border-[#ECE7DE] divide-y divide-[#F1EDE5] font-manrope text-[11.5px]">
                          <div className="py-1.5 flex items-baseline justify-between gap-3">
                            <span className="text-[#6E6352] font-semibold shrink-0">Spatial Plan</span>
                            <span className="text-[#0D1F17] font-bold text-right">{layoutText}</span>
                          </div>
                          <div className="py-1.5 flex items-baseline justify-between gap-3">
                            <span className="text-[#6E6352] font-semibold shrink-0">Storage</span>
                            <span className="text-[#0D1F17] font-bold text-right">Full-Height Lockable Wardrobe</span>
                          </div>
                          <div className="py-1.5 flex items-baseline justify-between gap-3">
                            <span className="text-[#6E6352] font-semibold shrink-0">Bath &amp; Utilities</span>
                            <span className="text-[#166534] font-bold text-right">Attached Bath · ₹0 Power</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Clean Single Enquiry Footer */}
                    <div className="px-4 xl:px-4.5 pb-4">
                      <button
                        type="button"
                        onClick={() =>
                          openWA(`${room.title} (${isAcGlobal ? 'AC Suite' : 'Non-AC Suite'}) Availability & Pricing`)
                        }
                        className={`group/btn w-full py-2.5 px-4 rounded-full font-manrope text-xs font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${isSignature
                            ? 'bg-[#0B1D16] hover:bg-[#16382A] text-white shadow-md'
                            : 'bg-white hover:bg-[#0B1D16] text-[#0D1F17] hover:text-white border border-[#0D1F17]'
                          }`}
                      >
                        <span>Enquire {room.shortTitle} Availability</span>
                        <span className="transition-transform duration-300 group-hover/btn:translate-x-1">
                          →
                        </span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* ══════════════════════════════════════════════════════════════════
              ARCHITECTURAL FINANCIAL AUDIT LEDGER (Playfair + Manrope · Pure Math)
          ══════════════════════════════════════════════════════════════════ */}
            {(() => {
              const horizons = [
                {
                  months: 1 as const,
                  label: '1 Month',
                  total: '₹11,500',
                  equiv: 'Retained every month—equivalent to an additional SIP installment or domestic flight.',
                },
                {
                  months: 6 as const,
                  label: '6 Months',
                  total: '₹69,000',
                  equiv: 'Equivalent to a flagship laptop or smartphone upgrade kept in your account.',
                },
                {
                  months: 12 as const,
                  label: '1 Year',
                  total: '₹1,38,000',
                  equiv: 'Equivalent to an international holiday or emergency corpus built effortlessly.',
                },
                {
                  months: 24 as const,
                  label: '2 Years',
                  total: '₹2,76,000',
                  equiv: 'Substantial capital preserved—enough for a vehicle down payment or equity allocation.',
                },
              ];
              const currentHorizon = horizons.find((h) => h.months === savingsHorizon) || horizons[2];
              const formatInr = (val: number) => '₹' + val.toLocaleString('en-IN');
              const ledgerItems = [
                {
                  title: 'AC & Room Sub-Meter Electricity',
                  detail: 'Billed separately at ₹12–15 / unit in typical PGs',
                  monthlyLoss: 3500,
                },
                {
                  title: 'Outside Meals & Delivery Markups',
                  detail: 'Daily tiffins, lunch orders & platform surcharges',
                  monthlyLoss: 6000,
                },
                {
                  title: 'Personal Broadband & 5G Top-Ups',
                  detail: 'Backup internet plans required for hybrid work',
                  monthlyLoss: 1000,
                },
                {
                  title: 'Amortised Brokerage & Wash Tokens',
                  detail: 'Upfront agent commission & external laundry fees',
                  monthlyLoss: 1000,
                },
              ];

              return (
                <div className="mt-8 sm:mt-10 rounded-3xl border border-[#D4C9B8] bg-[#F6F2EA] text-[#0D1F17] shadow-[0_24px_60px_-20px_rgba(13,31,23,0.1)] overflow-hidden max-w-6xl mx-auto">
                  <div className="p-5 sm:p-7 lg:p-8">
                    {/* Editorial Header + Spring Horizon Switcher */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#DDD4C5]">
                      <div className="max-w-2xl">
                        <h3
                          className="font-playfair font-semibold text-[#0D1F17] leading-[1.08] tracking-[-0.02em]"
                          style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)' }}
                        >
                          Uncompromising Value.{' '}
                          <span className="font-normal italic text-[#8A6B2D]">₹11,500+ Retained Monthly.</span>
                        </h3>
                        <p className="font-manrope text-[#35483F] mt-3 text-sm leading-relaxed font-medium">
                          Low advertised base rates across Madhapur exclude recurring monthly surcharges. Select your expected stay duration to view the exact invoice difference.
                        </p>
                      </div>

                      <div
                        role="tablist"
                        aria-label="Stay savings horizon"
                        className="grid grid-cols-4 w-full lg:w-auto lg:inline-flex items-center gap-1 p-1.5 rounded-full bg-white border border-[#D4C9B8] lg:self-end shrink-0"
                      >
                        {horizons.map((h) => {
                          const isActive = savingsHorizon === h.months;
                          return (
                            <button
                              key={h.months}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              onClick={() => setSavingsHorizon(h.months)}
                              className={`relative px-1.5 sm:px-4 py-2 rounded-full font-manrope text-[11px] sm:text-xs font-bold text-center whitespace-nowrap transition-colors duration-200 cursor-pointer ${isActive ? 'text-white' : 'text-[#35483F] hover:text-[#0D1F17]'
                                }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="horizonPill"
                                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                  className="absolute inset-0 rounded-full bg-[#0D1F17]"
                                />
                              )}
                              <span className="relative z-10">{h.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Two-Column Swiss Financial Statement */}
                    <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                      {/* Left 8 Cols: Crisp White Line-Item Ledger */}
                      <div className="lg:col-span-8 rounded-2xl bg-white border border-[#DDD4C5] px-6 sm:px-8 py-6">
                        <div className="hidden sm:grid grid-cols-12 gap-4 pb-3.5 border-b border-[#E8E2D7] font-manrope text-[11px] font-bold uppercase tracking-[0.12em] text-[#6E6352]">
                          <div className="col-span-6">Recurring Expense</div>
                          <div className="col-span-3 text-right">Typical PG ({currentHorizon.label})</div>
                          <div className="col-span-3 text-right text-[#166534]">StaySync</div>
                        </div>

                        <div className="divide-y divide-[#EFEAE0]">
                          {ledgerItems.map((row, idx) => (
                            <div
                              key={row.title}
                              className="py-2.5 sm:py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-center"
                            >
                              <div className="sm:col-span-6 flex items-baseline gap-3.5">
                                <span className="font-playfair italic text-sm font-semibold text-[#8A6B2D] tabular-nums">
                                  0{idx + 1}
                                </span>
                                <div>
                                  <div className="font-manrope font-bold text-sm sm:text-[15px] text-[#0D1F17]">
                                    {row.title}
                                  </div>
                                  <div className="font-manrope text-xs text-[#5A6B62] mt-0.5">
                                    {row.detail}
                                  </div>
                                </div>
                              </div>

                              <div className="sm:col-span-3 flex sm:justify-end items-center justify-between pl-7 sm:pl-0">
                                <span className="sm:hidden font-manrope text-xs text-[#6E6352]">Elsewhere:</span>
                                <motion.span
                                  key={`${row.title}-${savingsHorizon}`}
                                  initial={{ opacity: 0.35, y: 4 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.25 }}
                                  className="font-manrope font-bold text-sm sm:text-[15px] text-[#8F2D2D] line-through decoration-[#8F2D2D]/50 tabular-nums"
                                >
                                  {formatInr(row.monthlyLoss * savingsHorizon)}
                                </motion.span>
                              </div>

                              <div className="sm:col-span-3 flex sm:justify-end items-center justify-between pl-7 sm:pl-0">
                                <span className="sm:hidden font-manrope text-xs text-[#166534]">StaySync:</span>
                                <span className="font-manrope font-bold text-xs sm:text-sm text-[#166534] tabular-nums">
                                  ₹0 Included
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right 4 Cols: Authoritative Retained Capital Panel */}
                      <div className="lg:col-span-4 rounded-2xl bg-[#0B1D16] text-white p-7 sm:p-8 flex flex-col justify-between">
                        <div>
                          <div className="font-manrope text-xs font-semibold uppercase tracking-[0.14em] text-[#D8B86A]">
                            Capital Retained · {currentHorizon.label}
                          </div>
                          <motion.div
                            key={savingsHorizon}
                            initial={{ opacity: 0.4, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="font-playfair font-semibold text-white tabular-nums mt-3 leading-none"
                            style={{ fontSize: 'clamp(2.4rem, 3.8vw, 3.25rem)' }}
                          >
                            {currentHorizon.total}
                          </motion.div>
                          <div className="h-px w-full bg-white/15 my-5" />
                          <p className="font-manrope text-[13.5px] text-[#CFE0D8] leading-relaxed">
                            {currentHorizon.equiv}
                          </p>
                        </div>

                        <div className="mt-7 pt-4 border-t border-white/15 flex items-center justify-between font-manrope text-xs">
                          <span className="text-[#9AB4A8]">Monthly rate lock</span>
                          <span className="font-bold text-[#D8B86A]">₹0 Hidden Extras</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </Anim>

        {/* ══════════════════════════════════════════════════════════════════════
          7. FOOD & DINING — Single-Screen Chef Culinary Pavilion
             (Pure White + Engraved Watermark · Live Chef Reel · Mobile Tab View)
      ══════════════════════════════════════════════════════════════════════ */}
        <Anim
          id="food"
          dir="none"
          className="py-8 sm:py-10 lg:py-10 px-4 sm:px-8 lg:px-12 pg-paper scroll-mt-16 border-t border-[#E5DFD5] text-[#0D1F17] relative overflow-hidden"
        >
          <WatermarkCulinaryHeritage />

          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Compact Editorial Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-4 sm:pb-5 border-b border-[#E4DDD2] mb-5">
              <div>
                <h2
                  className="font-playfair font-semibold text-[#0D1F17] leading-[1.05] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.8rem, 3.1vw, 2.65rem)' }}
                >
                  Good Homestyle Dining.{' '}
                  <span className="font-normal italic text-[#8A6B2D]">Prepared 3× Daily.</span>
                </h2>
                <p className="font-manrope text-[#2E4037] mt-1.5 text-xs sm:text-[13.5px] leading-relaxed max-w-2xl font-medium">
                  Cooked fresh daily by in-house chefs in a strictly sanitized kitchen—100% separate pure-vegetarian cookware, free office dabba packing, and weekly chicken &amp; egg specials.
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6F2EA] border border-[#DDD4C5] text-xs font-manrope font-bold text-[#166534] shrink-0">
                <span>Complimentary Guest Tasting Available</span>
              </div>
            </div>

            {/* Mobile Thumb-First Meal Switcher (< md) */}
            <div className="md:hidden">
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#F6F2EA] border border-[#DDD4C5] mb-3.5">
                {meals.map((m, i) => {
                  const active = activeFoodIndex === i;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveFoodIndex(i)}
                      className={`py-2 px-2 rounded-xl font-manrope text-xs font-extrabold transition-colors cursor-pointer ${active
                          ? 'bg-[#0B1D16] text-white shadow-xs'
                          : 'text-[#35483F] hover:text-[#0D1F17]'
                        }`}
                    >
                      {m.meal}
                    </button>
                  );
                })}
              </div>

              {(() => {
                const meal = meals[activeFoodIndex] || meals[0];
                const index = activeFoodIndex;
                const serviceIndex = `0${index + 1}`;
                return (
                  <div className="rounded-3xl border border-[#DCD4C6] bg-white shadow-[0_16px_40px_-16px_rgba(11,29,22,0.12)] overflow-hidden">
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#0D1F17]">
                      {index === 2 ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          poster="/pg/gallery/egg-roast-real.jpg"
                          className="w-full h-full object-cover"
                        >
                          <source src="/pg/video/dining-reel.mp4" type="video/mp4" />
                        </video>
                      ) : (
                        <Image
                          src={meal.image}
                          alt={meal.title}
                          fill
                          className="object-cover"
                          sizes="100vw"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2.5 inset-x-3.5 flex items-center justify-between font-manrope text-[11px] font-bold text-white">
                        <span>{meal.tag} · {meal.time}</span>
                        <span className="text-[#E5C573]">Included</span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-playfair italic text-base text-[#8A6B2D] font-semibold">
                          {serviceIndex} · {meal.meal}
                        </span>
                        <span className="text-[10.5px] font-manrope font-bold text-[#166534] bg-[#EEF7F1] px-2.5 py-0.5 rounded-full">
                          {meal.pill}
                        </span>
                      </div>

                      <h3 className="font-playfair font-semibold text-xl text-[#0D1F17] leading-tight mt-1">
                        {meal.title}
                      </h3>
                      <p className="font-manrope text-xs text-[#35483F] mt-1 leading-snug">
                        {meal.subtitle}
                      </p>

                      <div className="space-y-1.5 mt-3 pt-2.5 border-t border-[#ECE7DE] font-manrope text-xs text-[#1F3329]">
                        {meal.items.map((item, ii) => (
                          <div key={ii} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8A6B2D] shrink-0 mt-1.5" />
                            <span className="leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Desktop 3-Column Separated Culinary Showcase (md+ · Fits Single Screen) */}
            <div className="hidden md:grid md:grid-cols-3 gap-4 xl:gap-5">
              {meals.map((meal, index) => {
                const serviceIndex = `0${index + 1}`;
                return (
                  <div
                    key={meal.id}
                    className="rounded-3xl border border-[#DCD4C6] hover:border-[#8A6B2D] bg-white shadow-[0_14px_38px_-18px_rgba(11,29,22,0.1)] transition-all duration-300 overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      {/* 16:9 Photo / Live Chef Video Header (Clean Top — Zero Navbar Collision) */}
                      <div className="relative aspect-[16/9] overflow-hidden bg-[#0D1F17]">
                        {index === 2 ? (
                          <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            poster="/pg/gallery/egg-roast-real.jpg"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          >
                            <source src="/pg/video/dining-reel.mp4" type="video/mp4" />
                          </video>
                        ) : (
                          <Image
                            src={meal.image}
                            alt={meal.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            sizes="33vw"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                        {/* Bottom Bar Only (Never Top Corners) */}
                        <div className="absolute bottom-2.5 inset-x-3.5 flex items-center justify-between font-manrope text-[11px] font-bold text-white">
                          <span>{meal.pill}</span>
                          <span className="text-[#E5C573] text-[10.5px]">{meal.time}</span>
                        </div>
                      </div>

                      {/* Compact Editorial Body */}
                      <div className="p-4 xl:p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-playfair italic font-medium text-lg text-[#8A6B2D] tabular-nums">
                            {serviceIndex} · {meal.meal}
                          </span>
                          <span className="text-[10px] font-manrope font-bold text-[#166534] bg-[#EEF7F1] px-2.5 py-0.5 rounded-full border border-[#CBE4D3]">
                            {meal.tag}
                          </span>
                        </div>

                        <h3 className="font-playfair font-semibold text-[1.3rem] text-[#0D1F17] leading-tight mt-1">
                          {meal.title}
                        </h3>

                        <p className="font-manrope text-xs text-[#35483F] mt-1 leading-snug line-clamp-2">
                          {meal.subtitle}
                        </p>

                        <div className="space-y-1.5 mt-3 pt-2.5 border-t border-[#ECE7DE] font-manrope text-xs text-[#1F3329]">
                          {meal.items.map((item, ii) => (
                            <div key={ii} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8A6B2D] shrink-0 mt-1.5" />
                              <span className="leading-snug">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 xl:px-5 pb-4">
                      <div className="py-2 px-3 rounded-xl bg-[#F6F2EA] border border-[#E4DDD2] text-[11px] font-manrope font-bold text-[#166534] truncate">
                        {meal.quickPerk}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Compact Dietary Standards Footnote Strip */}
            <div className="mt-4 py-2.5 px-4 rounded-2xl bg-[#F6F2EA] border border-[#E0D8CA] flex flex-wrap items-center justify-between gap-3 text-[11.5px] font-manrope font-bold text-[#0D1F17]">
              <span>100% Separate Pure-Veg Utensils</span>
              <span className="hidden sm:inline text-[#C8BCA9]">·</span>
              <span>RO Mineral Water in Cooking</span>
              <span className="hidden sm:inline text-[#C8BCA9]">·</span>
              <span>Free Morning Office Dabba</span>
              <span className="hidden sm:inline text-[#C8BCA9]">·</span>
              <span className="text-[#166534]">Sunday Hyderabadi Dum Biryani</span>
            </div>
          </div>
        </Anim>

        {/* ══════════════════════════════════════════════════════════════════════
          9. AMENITIES & INCLUSIONS — Scroll-Driven Sticky Cinema & Ink Manifesto
      ══════════════════════════════════════════════════════════════════════ */}
        <TenEssentialsSection />

        {/* ══════════════════════════════════════════════════════════════════════
          10. CONTACT — Interactive Personal Concierge Visit Pass Builder
              (Zero Circles · Zero Eyebrows · Playfair + Manrope · Curtain Edge)
      ══════════════════════════════════════════════════════════════════════ */}
        <Anim
          id="contact"
          dir="none"
          className="scroll-mt-16 py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 bg-[#071610] text-white border-b border-[#E5C573]/30 relative overflow-hidden"
        >
          {/* Architectural Hairline Grid & Roof Gable Watermark (Zero Circles) */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(rgba(229,197,115,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(229,197,115,0.09) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />
          <svg
            className="absolute top-6 right-6 w-80 h-56 pointer-events-none opacity-15"
            viewBox="0 0 360 240"
            fill="none"
            aria-hidden="true"
          >
            <path d="M40 175 L180 54 L320 175" stroke="#E5C573" strokeWidth="1.4" />
            <path d="M84 175 L180 94 L276 175" stroke="#E5C573" strokeWidth="1" />
            <line x1="40" y1="200" x2="320" y2="200" stroke="#E5C573" strokeWidth="0.9" />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* LEFT 5 COLS: Management Concierge Dossier */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2
                    className="font-playfair font-semibold text-white leading-[1.03] tracking-[-0.025em]"
                    style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.45rem)' }}
                  >
                    Visit in Person.{' '}
                    <span className="block font-normal italic text-[#E5C573]">
                      Zero deposit required.
                    </span>
                  </h2>
                  <p className="font-manrope text-[#B6CCC1] text-sm leading-relaxed mt-3.5 max-w-md">
                    Step inside available beds, test the 200 Mbps fiber live, and taste homestyle dining before committing a single rupee.
                  </p>
                </div>

                {/* Management Signature Strip */}
                <div className="rounded-2xl bg-[#0C2118] border border-[#E5C573]/25 p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                    <div>
                      <div className="font-playfair font-semibold text-2xl text-white leading-none">
                        Akula Sathish
                      </div>
                      <div className="font-manrope text-[11px] font-bold uppercase tracking-[0.14em] text-[#E5C573] mt-1.5">
                        Managing Director · On-Site Desk
                      </div>
                    </div>
                    <a
                      href={`tel:${contactPhone}`}
                      className="font-playfair font-semibold text-xl text-white hover:text-[#E5C573] transition-colors"
                    >
                      +91 {contactPhone}
                    </a>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-manrope text-xs">
                    <p className="text-[#A8BFB4] leading-relaxed">
                      Street No. 6, Chanda Naik Nagar · Opp. ITR, Madhapur
                    </p>
                    <a
                      href="https://maps.google.com/?q=StaySync+PG+Madhapur+Hyderabad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-[#E5C573] hover:text-white shrink-0 transition-colors"
                    >
                      <span>Google Maps</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Hairline Assurances (Zero Checkboxes) */}
                <div className="border-t border-white/15 divide-y divide-white/10 font-manrope text-xs text-[#C6D8CF]">
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#88A597]">Tour hours</span>
                    <span className="font-bold text-white">Walk in daily · 9 AM – 9 PM</span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#88A597]">Live verification</span>
                    <span className="font-bold text-white">Rooms, Wi-Fi speed &amp; chef meal</span>
                  </div>
                  <div className="py-3 flex items-center justify-between">
                    <span className="text-[#88A597]">Brokerage fee</span>
                    <span className="font-bold text-[#E5C573]">₹0 · Direct Owner Contract</span>
                  </div>
                </div>
              </div>

              {/* RIGHT 7 COLS: Unique Interactive Concierge Pass Builder */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#0B1E16] border border-[#E5C573]/30 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] overflow-hidden">
                  {/* Live Dynamic Guest Pass Ticket Preview */}
                  <div className="bg-[#102A20] border-b border-dashed border-[#E5C573]/30 px-5 sm:px-8 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="font-manrope text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E5C573]">
                        StaySync Personal Guest Pass · Madhapur
                      </div>
                      <div className="font-playfair font-semibold text-xl sm:text-2xl text-white mt-0.5 truncate max-w-[260px] sm:max-w-xs">
                        {visitName.trim() ? visitName.trim() : 'Guest Walkthrough Pass'}
                      </div>
                    </div>

                    <div className="text-left sm:text-right font-manrope">
                      <div className="text-xs font-extrabold text-white">
                        {selectedRoomForVisit} · {isAcGlobal ? 'AC ₹0 Power' : 'Non-AC'}
                      </div>
                      <div className="text-[11px] font-semibold text-[#A9C2B7] mt-0.5">
                        {visitDay === 'Pick Date' && visitDate ? visitDate : visitDay} · {visitSlot}
                      </div>
                    </div>
                  </div>

                  {/* Form Body */}
                  <div className="p-5 sm:p-8">
                    {visitSubmitted ? (
                      <div className="py-8 text-center space-y-4 font-manrope">
                        <div className="font-playfair italic text-4xl text-[#E5C573]">Pass Issued</div>
                        <h4 className="font-playfair font-semibold text-2xl text-white">
                          WhatsApp Visit Request Ready
                        </h4>
                        <p className="text-xs sm:text-sm text-[#B6CCC1] max-w-sm mx-auto leading-relaxed">
                          On-site management confirms arrival slots within minutes. No deposit or paperwork needed for your tour.
                        </p>
                        <button
                          type="button"
                          onClick={() => setVisitSubmitted(false)}
                          className="mt-2 px-6 py-2.5 rounded-full border border-[#E5C573]/40 text-xs font-bold text-[#E5C573] hover:bg-[#E5C573] hover:text-[#071610] transition-colors cursor-pointer"
                        >
                          Modify Visit Pass
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleVisitSubmit} className="space-y-5 font-manrope">
                        {/* Underline Architectural Inputs (Zero Box Clutter) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DAA9B] block mb-1.5">
                              Your Full Name
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Rahul Sharma"
                              value={visitName}
                              onChange={(e) => setVisitName(e.target.value)}
                              className="w-full py-2.5 px-0 bg-transparent border-0 border-b border-white/25 focus:border-[#E5C573] text-white text-sm placeholder:text-white/25 focus:outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DAA9B] block mb-1.5">
                              WhatsApp Number
                            </label>
                            <div className="relative flex items-center border-b border-white/25 focus-within:border-[#E5C573] transition-colors">
                              <span className="text-sm font-bold text-[#E5C573] pr-2.5 select-none">
                                +91
                              </span>
                              <input
                                type="tel"
                                required
                                placeholder="9876543210"
                                value={visitPhone}
                                onChange={(e) => setVisitPhone(e.target.value)}
                                className="w-full py-2.5 px-0 bg-transparent border-0 text-white text-sm placeholder:text-white/25 focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        {/* 1-Tap Spring Suite Selector */}
                        <div>
                          <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DAA9B] block mb-2">
                            Preferred Suite Tier
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {(['2-Sharing Room', '3-Sharing Room', '4-Sharing Room'] as const).map((tier) => {
                              const active = selectedRoomForVisit === tier;
                              return (
                                <button
                                  key={tier}
                                  type="button"
                                  onClick={() => setSelectedRoomForVisit(tier)}
                                  className={`relative py-2.5 px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${active
                                      ? 'text-[#071610]'
                                      : 'text-[#C6D8CF] bg-[#0F271E] hover:bg-[#143427] border border-white/10'
                                    }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="contactSuitePill"
                                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                      className="absolute inset-0 rounded-xl bg-[#E5C573]"
                                    />
                                  )}
                                  <span className="relative z-10">{tier.replace(' Room', '')}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 1-Tap Arrival Day + Time Slot */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DAA9B] block mb-2">
                              Preferred Day
                            </label>
                            <div className="grid grid-cols-2 gap-1.5">
                              {(['Today', 'Tomorrow', 'This Weekend', 'Pick Date'] as const).map((day) => {
                                const active = visitDay === day;
                                return (
                                  <button
                                    key={day}
                                    type="button"
                                    onClick={() => setVisitDay(day)}
                                    className={`py-2 px-2.5 rounded-lg text-[11.5px] font-bold transition-colors cursor-pointer border ${active
                                        ? 'bg-white text-[#071610] border-white'
                                        : 'bg-[#0F271E] text-[#B6CCC1] border-white/10 hover:border-white/25'
                                      }`}
                                  >
                                    {day}
                                  </button>
                                );
                              })}
                            </div>
                            {visitDay === 'Pick Date' && (
                              <input
                                type="date"
                                required
                                value={visitDate}
                                onChange={(e) => setVisitDate(e.target.value)}
                                className="mt-2 w-full px-3 py-2 rounded-lg bg-[#0F271E] border border-[#E5C573]/40 text-white text-xs focus:outline-none"
                              />
                            )}
                          </div>

                          <div>
                            <label className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DAA9B] block mb-2">
                              Arrival Window
                            </label>
                            <div className="grid grid-cols-1 gap-1.5">
                              {(
                                [
                                  'Morning (10–1)',
                                  'Afternoon (1–5)',
                                  'Evening (5–8)',
                                ] as const
                              ).map((slot) => {
                                const active = visitSlot === slot;
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => setVisitSlot(slot)}
                                    className={`py-2 px-3 rounded-lg text-[11.5px] font-bold text-left transition-colors cursor-pointer border flex items-center justify-between ${active
                                        ? 'bg-white text-[#071610] border-white'
                                        : 'bg-[#0F271E] text-[#B6CCC1] border-white/10 hover:border-white/25'
                                      }`}
                                  >
                                    <span>{slot}</span>
                                    {active && <span className="text-[#166534] text-[10px]">Selected</span>}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="group w-full py-3.5 px-6 rounded-full bg-[#E5C573] hover:bg-[#F0D58A] text-[#071610] font-extrabold text-xs sm:text-sm tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Confirm Guest Pass on WhatsApp</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Anim>
      </main>

      {/* ══════════════════════════════════════════════════════════════════════
          11. REVEALING MINIMAL FOOTER — Sticky Curtain Uncover Under Contact
              (Warm Architectural Ivory · Physically & Tonally Separate · Minimal Height)
      ══════════════════════════════════════════════════════════════════════ */}
      <footer className="sticky bottom-0 z-0 bg-[#FAF7F2] pg-paper text-[#0D1F17] font-manrope border-t border-[#DED6C9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
            {/* Brand + Phone + Quick Enquiry */}
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-4 sm:gap-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0B1D16] p-1.5 flex items-center justify-center shrink-0">
                  <Image src="/logo.png" alt="StaySync" width={22} height={22} className="object-contain" />
                </div>
                <div>
                  <div className="font-playfair font-semibold text-xl text-[#0D1F17] leading-none">
                    StaySync
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A6B2D] mt-0.5">
                    Madhapur · Opp. ITR
                  </div>
                </div>
              </div>

              <div className="h-7 w-px bg-[#DFD7CA] hidden sm:block" />

              <div className="flex items-center gap-3 text-xs">
                <a
                  href={`tel:${contactPhone}`}
                  className="font-playfair font-semibold text-lg text-[#0D1F17] hover:text-[#8A6B2D] transition-colors"
                >
                  +91 {contactPhone}
                </a>
                <button
                  type="button"
                  onClick={() => openWA()}
                  className="px-3.5 py-1.5 rounded-full bg-[#0B1D16] hover:bg-[#173A2C] text-white text-[11px] font-bold transition-colors cursor-pointer"
                >
                  WhatsApp
                </button>
              </div>
            </div>

            {/* Clean Minimal Navigation Links */}
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#2E4037]">
              {[
                ['#rooms', 'Rooms'],
                ['#food', 'Dining'],
                ['#amenities', 'Inclusions'],
                ['#video-tour', 'Walkthrough'],
                ['/pg/gallery', 'Gallery'],
                ['#contact', 'Visit'],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="hover:text-[#8A6B2D] transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Compact Photo Gallery Link Pill */}
            <Link
              href="/pg/gallery"
              className="group inline-flex items-center justify-between gap-3 rounded-full bg-white hover:bg-[#0B1D16] border border-[#D4C9B8] hover:border-[#0B1D16] px-3 py-1.5 transition-colors self-start lg:self-auto shadow-2xs"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-1.5">
                  <span className="relative w-7 h-7 rounded-full overflow-hidden border border-white">
                    <Image src="/pg/gallery/staysync-twilight-facade.jpg" alt="StaySync Building" fill sizes="28px" className="object-cover" />
                  </span>
                  <span className="relative w-7 h-7 rounded-full overflow-hidden border border-white">
                    <Image src="/pg/rooms/real-suite-bed.jpg" alt="Suite" fill sizes="28px" className="object-cover" />
                  </span>
                </div>
                <span className="text-xs font-bold text-[#0D1F17] group-hover:text-white transition-colors pr-1">
                  Photo Gallery (+10)
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#8A6B2D] group-hover:text-[#E5C573] transition-transform group-hover:translate-x-0.5 mr-1" />
            </Link>
          </div>

          {/* Slim Base Legal Line */}
          <div className="mt-4 pt-3.5 pb-16 sm:pb-0 border-t border-[#E2DAD0] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#4A5D54]">
            <p>© {new Date().getFullYear()} StaySync PG. All rights reserved.</p>
            <div className="flex items-center gap-4 font-semibold">
              <a
                href="https://maps.google.com/?q=StaySync+PG+Madhapur+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8A6B2D] transition-colors"
              >
                Street No. 6, Chanda Naik Nagar
              </a>
              <span className="text-[#C8BCA9]">·</span>
              <Link href="/login" className="hover:text-[#0D1F17] transition-colors">
                Owner Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════════════════════════════
          12. WHATSAPP INQUIRY MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      {showWhatsAppModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EADBCE] max-w-sm w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setShowWhatsAppModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-[#556961] hover:bg-[#F2EBE1] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6 text-[#25D366] fill-current" />
            </div>

            <h3 className="font-fraunces text-2xl font-bold text-[#0A1F17]">Chat on WhatsApp</h3>
            <p className="font-jakarta text-xs text-[#556961] mt-1.5 leading-relaxed">
              {targetRoomName
                ? `Enquiring directly about ${targetRoomName}`
                : 'Chat with our management team for room availability and special offers.'}
            </p>

            <form onSubmit={handleWARedirect} className="mt-5 space-y-4 font-jakarta">
              <div>
                <label className="text-xs font-bold text-[#556961] block mb-1.5">What is your Name?</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8BAAA0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="e.g. Sai Kumar"
                    value={tenantName}
                    onChange={(e) => setTenantName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADBCE] text-[#0A1F17] text-xs focus:border-[#25D366] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1DB958] text-white font-bold text-xs transition-all shadow-md shadow-[#25D366]/20 flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white" />
                  <span>{tenantName.trim() ? `Continue as ${tenantName.trim()}` : 'Open WhatsApp'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleWARedirect()}
                  className="w-full py-2 text-center text-xs font-semibold text-[#556961] hover:text-[#0A1F17] transition-colors"
                >
                  Skip name & open directly
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          13. VISIT BOOKING MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      {showVisitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EADBCE] max-w-md w-full p-6 sm:p-8 relative shadow-2xl">
            <button
              onClick={() => setShowVisitModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-[#556961] hover:bg-[#F2EBE1] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-fraunces text-2xl sm:text-3xl font-bold text-[#0A1F17]">
              Book an In-Person Visit
            </h3>
            <p className="font-jakarta text-xs text-[#556961] mt-1 leading-relaxed">
              Experience the rooms, attached washrooms, and chef-cooked dining in person.
            </p>

            {visitSubmitted ? (
              <div className="py-8 text-center space-y-3 font-jakarta">
                <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                <h4 className="font-fraunces text-2xl font-bold text-[#0A1F17]">Visit Request Sent!</h4>
                <p className="text-xs text-[#556961]">
                  We are opening WhatsApp with your visit confirmation details.
                </p>
                <button
                  onClick={() => {
                    setVisitSubmitted(false);
                    setShowVisitModal(false);
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-[#0A1F17] text-white text-xs font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleVisitSubmit} className="mt-6 space-y-4 font-jakarta">
                <div>
                  <label className="text-xs font-bold text-[#556961] block mb-1.5">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Rahul Sharma"
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADBCE] text-[#0A1F17] text-xs focus:border-[#D4A843] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#556961] block mb-1.5">WhatsApp / Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={visitPhone}
                    onChange={(e) => setVisitPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADBCE] text-[#0A1F17] text-xs focus:border-[#D4A843] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#556961] block mb-1.5">Room Sharing Preference</label>
                  <select
                    value={selectedRoomForVisit}
                    onChange={(e) => setSelectedRoomForVisit(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADBCE] text-[#0A1F17] text-xs focus:border-[#D4A843] focus:outline-none transition-colors"
                  >
                    <option value="2-Sharing Room">Signature 2-Sharing</option>
                    <option value="3-Sharing Room">Premium 3-Sharing</option>
                    <option value="4-Sharing Room">Executive 4-Sharing</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#556961] block mb-1.5">Preferred Visit Date</label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#EADBCE] text-[#0A1F17] text-xs focus:border-[#D4A843] focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#E5BE5E] hover:bg-[#D4A843] text-[#0A1F17] font-extrabold text-xs transition-all shadow-xl flex items-center justify-center gap-2 mt-2 hover:scale-102"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Request on WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════
          14. FIXED FLOATING WHATSAPP BUTTON
      ══════════════════════════════════════════════════════════════════════ */}
      <aside aria-label="Quick WhatsApp" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={() => openWA()}
          className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1DB958] text-white font-jakarta font-extrabold text-sm shadow-2xl shadow-[#25D366]/40 hover:scale-105 active:scale-95 transition-all"
          title="Chat directly on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 fill-white shrink-0" />
          <span className="hidden sm:inline">Chat with Us</span>
        </button>
      </aside>

    </div>
  );
}
