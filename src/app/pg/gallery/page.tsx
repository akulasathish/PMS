"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Phone,
  MessageSquare,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface GalleryItem {
  id: string;
  src: string;
  category: 'bedroom' | 'washroom' | 'dining' | 'facility';
  categoryLabel: string;
  title: string;
  description: string;
  aspect?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-2share',
    src: '/pg/rooms/2-share.jpg',
    category: 'bedroom',
    categoryLabel: 'Executive Suite',
    title: 'Signature 2-Sharing Bedroom',
    description: 'Generous floor plan with personal lockable wooden wardrobes, dedicated desk area, and natural ventilation.',
  },
  {
    id: 'g-3share',
    src: '/pg/rooms/3-share.jpg',
    category: 'bedroom',
    categoryLabel: 'Community Flagship',
    title: 'Comfortable 3-Sharing Bedroom',
    description: 'Ergonomic tri-bed layout with wide center aisle, sunlit window, and personal full-height wooden cupboards.',
  },
  {
    id: 'g-4share',
    src: '/pg/rooms/4-share.jpg',
    category: 'bedroom',
    categoryLabel: 'Smart Value Pod',
    title: 'Executive 4-Sharing Bedroom',
    description: 'Designated corner bed layout optimized for maximum personal comfort, privacy, and budget value.',
  },
  {
    id: 'g-bed-luxury',
    src: '/pg/rooms/hero-luxury-bedroom.jpg',
    category: 'bedroom',
    categoryLabel: 'Architectural Perspective',
    title: 'Curated Suite Ambience',
    description: 'Hospitality-grade lighting, ergonomic bedding, and quiet personal sanctuary for working professionals.',
  },
  {
    id: 'g-washroom',
    src: '/pg/gallery/washroom.jpg',
    category: 'washroom',
    categoryLabel: 'Private Attached Bath',
    title: 'Attached Western Washroom',
    description: 'Private western commode, modern ceramic sanitaryware, and 24/7 hot water geyser connection inside every room.',
  },
  {
    id: 'g-wada',
    src: '/pg/gallery/wada.jpg',
    category: 'dining',
    categoryLabel: 'Morning Tiffin',
    title: 'Hot South Indian Breakfast',
    description: 'Crispy wadas, hot idlis, ghee dosas, and slow-simmered sambar prepared fresh every morning from 7:30 AM.',
  },
  {
    id: 'g-lunch',
    src: '/pg/gallery/hero-luxury-dining.jpg',
    category: 'dining',
    categoryLabel: 'Executive Thali',
    title: 'Nutritious Afternoon Lunch',
    description: 'Wholesome Sona Masoori rice, slow-cooked dal, vegetable curries, thick curd, and free office dabba packing.',
  },
  {
    id: 'g-chicken',
    src: '/pg/gallery/chicken-curry.jpg',
    category: 'dining',
    categoryLabel: 'Night Dinner',
    title: 'Homestyle Chicken Curry & Phulkas',
    description: 'Hearty evening comfort food with rotating non-veg specials and guaranteed 100% separate veg cookware.',
  },
  {
    id: 'g-biryani',
    src: '/pg/gallery/biryani.jpg',
    category: 'dining',
    categoryLabel: 'Weekend Special',
    title: 'Sunday Hyderabadi Dum Biryani',
    description: 'Authentic slow-cooked Dum Biryani prepared for our weekly residents feast with aromatic spices.',
  },
  {
    id: 'g-real-bed',
    src: '/pg/rooms/real-suite-bed.jpg',
    category: 'bedroom',
    categoryLabel: 'Real Suite Photograph',
    title: 'Solid Teak Bed & Vitrified Marble Floor',
    description: 'Actual StaySync Madhapur suite featuring solid wooden cot, gleaming marble-finish tiles, and bedside switchboards.',
  },
  {
    id: 'g-real-interior',
    src: '/pg/rooms/real-suite-interior.jpg',
    category: 'bedroom',
    categoryLabel: 'Real Suite Photograph',
    title: 'Window Ventilation, Basin & Solid Teak Entry',
    description: 'Actual room perspective showing natural daylight window, in-room washbasin with mirror, and solid security door.',
  },
  {
    id: 'g-free-ac',
    src: '/pg/essentials/free-ac.jpg',
    category: 'bedroom',
    categoryLabel: 'Unmetered AC Comfort',
    title: 'Free AC & Room Electricity',
    description: 'Zero commercial sub-meters. Run your split AC comfortably through Hyderabad summer at ₹0 power bill.',
  },
  {
    id: 'g-ensuite-modern',
    src: '/pg/essentials/ensuite-washroom.jpg',
    category: 'washroom',
    categoryLabel: 'Attached En-Suite',
    title: 'Private Western Bath & 24/7 Hot Geyser',
    description: 'Modern attached washroom inside every room with dedicated electric water geyser and daily morning cleaning.',
  },
  {
    id: 'g-egg-roast',
    src: '/pg/gallery/egg-roast-real.jpg',
    category: 'dining',
    categoryLabel: 'Chef Kitchen Special',
    title: 'Freshly Tossed Masala Egg Roast',
    description: 'Real kitchen preparation by StaySync in-house chefs—cooked fresh in small batches with strict hygiene.',
  },
  {
    id: 'g-bagara-chicken',
    src: '/pg/gallery/bagara-chicken-real.jpg',
    category: 'dining',
    categoryLabel: 'Weekend Feast',
    title: 'Hyderabadi Bagara Rice & Homestyle Chicken',
    description: 'Aromatic spiced Bagara rice paired with slow-simmered homestyle chicken curry served piping hot.',
  },
  {
    id: 'g-laundry',
    src: '/pg/essentials/free-laundry.jpg',
    category: 'facility',
    categoryLabel: 'Resident Laundry',
    title: 'Multiple Automatic Washing Machines',
    description: 'Unlimited complimentary usage across multiple automatic washing machines—zero coin slots or laundry bills.',
  },
  {
    id: 'g-facade',
    src: '/pg/gallery/staysync-twilight-facade.jpg',
    category: 'facility',
    categoryLabel: 'Property Facade',
    title: 'StaySync Premium Men’s PG · Madhapur',
    description: 'Prime Chanda Naik Nagar address directly opposite ITR—a 5-minute walk from Cyber Towers & HITEC City.',
  },
  {
    id: 'g-facility',
    src: '/pg/rooms/hero-luxury-facility.jpg',
    category: 'facility',
    categoryLabel: 'Common Facilities',
    title: 'Workspaces & Dual 200 Mbps Fiber',
    description: 'Daily sanitized common areas, dual enterprise 200 Mbps optical fiber lines, and 24/7 dedicated generator backup.',
  },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'bedroom' | 'dining' | 'washroom'>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const openPhoto = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closePhoto = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredItems.length);
  };

  const prevPhoto = () => {
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const openWA = (subject = 'Property Gallery Enquiry') => {
    const text = encodeURIComponent(`Hi StaySync, I viewed your Property Photo Gallery and would like to enquire about room availability in Madhapur.`);
    window.open(`https://wa.me/918686113435?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0A1F17] flex flex-col justify-between">
      {/* ── Top Header Bar ── */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#EADBCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link
            href="/pg"
            className="inline-flex items-center gap-2 font-jakarta text-xs sm:text-sm font-bold text-[#0A1F17] hover:text-[#8A7030] transition-colors py-1.5 px-3 rounded-full hover:bg-[#EADBCE]/50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to StaySync Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href="tel:8686113435"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-jakarta font-bold text-[#0A1F17] hover:text-[#8A7030] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 8686113435</span>
            </a>

            <button
              onClick={() => openWA()}
              className="py-2 px-4 rounded-full bg-[#15803D] hover:bg-[#126932] text-white text-xs font-jakarta font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Gallery Content ── */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="font-jakarta text-[11px] font-extrabold uppercase tracking-widest text-[#8A7030] block mb-2">
            100% Verified Property Photographs
          </span>
          <h1
            className="font-fraunces font-bold text-[#0A1F17] leading-[1.12] tracking-tight"
            style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)' }}
          >
            Property & Living Gallery
          </h1>
          <p className="font-jakarta text-[#556961] mt-3 text-sm sm:text-base leading-relaxed">
            Real, authentic, and unedited photographs of our executive suites, private attached washrooms, and homestyle dining facilities in Madhapur, Opp. ITR.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-[#EADBCE]/70 border border-[#D5C6B6] max-w-md mx-auto text-xs font-jakarta font-bold shadow-2xs">
            {[
              { key: 'all' as const, label: 'All Photos' },
              { key: 'bedroom' as const, label: 'Suites & Rooms' },
              { key: 'washroom' as const, label: 'Washrooms' },
              { key: 'dining' as const, label: 'Homestyle Food' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`py-1.5 px-3.5 rounded-full transition-all cursor-pointer ${
                  activeFilter === tab.key
                    ? 'bg-[#0A1F17] text-white shadow-xs font-extrabold'
                    : 'text-[#4A5D54] hover:text-[#0A1F17]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openPhoto(index)}
              className="rounded-3xl border border-[#EADBCE] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-[#D5C6B6]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-white font-jakarta text-[10px] font-bold">
                    {item.categoryLabel}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 p-2 rounded-full bg-black/60 text-white/90 group-hover:text-white group-hover:bg-black/80 transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-fraunces font-bold text-lg text-[#0A1F17] group-hover:text-[#8A7030] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-jakarta text-xs text-[#556961] mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#EADBCE] flex items-center justify-between text-[11px] font-jakarta font-semibold text-[#8A7030]">
                  <span>StaySync Madhapur</span>
                  <span className="text-[#15803D]">Click to Enlarge ↗</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Direct Visit CTA Banner ── */}
        <div className="mt-14 sm:mt-20 p-8 sm:p-12 rounded-3xl bg-[#0A1F17] text-white text-center shadow-xl relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              backgroundImage: 'radial-gradient(#25D366 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15803D]/40 border border-[#15803D]/60 text-[#86EFAC] text-[11px] font-jakarta font-extrabold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#E5BE5E]" />
              <span>In-Person Walkthrough Available Today</span>
            </span>

            <h2 className="font-fraunces font-bold text-2xl sm:text-4xl text-white">
              Experience the Living Spaces in Person.
            </h2>
            <p className="font-jakarta text-xs sm:text-sm text-[#B8CDC7] mt-2.5 leading-relaxed">
              Photographs show quality, but nothing beats walking into our suites, checking the mattress firmness, and tasting our food before making a decision.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => openWA('Schedule In-Person Property Visit')}
                className="py-3 px-6 rounded-full bg-[#E5BE5E] hover:bg-[#D4A843] text-[#0A1F17] font-jakarta font-extrabold text-xs shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule Walkthrough on WhatsApp</span>
              </button>

              <Link
                href="/pg#rooms"
                className="py-3 px-6 rounded-full bg-white/10 hover:bg-white/20 text-white font-jakarta font-bold text-xs transition-all border border-white/20"
              >
                <span>View Room Rates & Options</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* ── Full-Screen Lightbox Modal ── */}
      {selectedPhotoIndex !== null && (
        <div
          onClick={closePhoto}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            onClick={closePhoto}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10 hidden sm:block"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10 hidden sm:block"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#0A1F17] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black">
              <Image
                src={filteredItems[selectedPhotoIndex].src}
                alt={filteredItems[selectedPhotoIndex].title}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            <div className="p-5 sm:p-6 bg-[#0A1F17] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-jakarta text-[10px] font-extrabold uppercase tracking-widest text-[#E5BE5E]">
                  {filteredItems[selectedPhotoIndex].categoryLabel} · Image {selectedPhotoIndex + 1} of {filteredItems.length}
                </span>
                <h3 className="font-fraunces font-bold text-xl sm:text-2xl text-white mt-0.5">
                  {filteredItems[selectedPhotoIndex].title}
                </h3>
                <p className="font-jakarta text-xs sm:text-sm text-[#B8CDC7] mt-1">
                  {filteredItems[selectedPhotoIndex].description}
                </p>
              </div>

              <button
                onClick={() => openWA(`Enquiry about ${filteredItems[selectedPhotoIndex].title}`)}
                className="py-2.5 px-4 rounded-xl bg-[#15803D] hover:bg-[#126932] text-white text-xs font-jakarta font-bold flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>Enquire This Room</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Footer ── */}
      <footer className="bg-[#06140F] border-t border-[#0A1F17] py-10 px-4 sm:px-6 lg:px-8 text-center text-xs font-jakarta text-[#8BAAA0]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-fraunces font-bold text-white text-base">StaySync Men&apos;s PG</span>
            <span>· Opp. ITR, Madhapur, Hyderabad</span>
          </div>
          <p>© {new Date().getFullYear()} StaySync PG. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

