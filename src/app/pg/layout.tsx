import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "StaySync Premium Men's PG | Madhapur, Hyderabad | Free Electricity & Meals",
  description: "Premium men's PG in Madhapur, Hyderabad near HITEC City. Free electricity (₹0 bills), 3-time non-repetitive meals, dual 200 Mbps Wi-Fi, 24/7 power backup, daily housekeeping, attached western washrooms, lockable wooden cupboards. 2/3/4/5 sharing. Contact: +91 8686113435.",
  keywords: [
    "men's PG in Madhapur Hyderabad",
    "PG near HITEC City",
    "paying guest Madhapur",
    "PG with free electricity Hyderabad",
    "best PG in Madhapur",
    "premium PG near Cyber Towers",
    "PG with meals Hyderabad",
    "affordable PG HITEC City",
    "boys PG Madhapur",
    "PG near Mindspace Hyderabad",
    "furnished PG Madhapur",
    "PG with Wi-Fi Hyderabad",
    "men's hostel Madhapur",
    "working professional PG Hyderabad",
    "PG near IT parks Hyderabad",
    "StaySync PG",
  ],
  openGraph: {
    title: "StaySync Premium Men's PG — Madhapur, Hyderabad",
    description: "Free electricity, 3-time meals, 200 Mbps Wi-Fi, 24/7 power backup. Premium men's PG near HITEC City, Cyber Towers & Mindspace. Call +91 8686113435.",
    url: "https://pg.staysync.online",
    siteName: "StaySync Premium Men's PG",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://pg.staysync.online/pg/rooms/2-share.jpg",
        width: 600,
        height: 800,
        alt: "StaySync Premium Men's PG Room in Madhapur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StaySync Premium Men's PG | Madhapur, Hyderabad",
    description: "Free electricity, 3-time meals, 200 Mbps Wi-Fi. Premium men's PG near HITEC City. Call +91 8686113435.",
    images: ["https://pg.staysync.online/pg/rooms/2-share.jpg"],
  },
  alternates: {
    canonical: "https://pg.staysync.online",
  },
};

export default function PgLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-[#0D1F17] antialiased selection:bg-[#D4A843]/25 selection:text-[#0D1F17]">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;0,9..144,800;1,9..144,400;1,9..144,600&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        .font-cormorant { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-fraunces  { font-family: 'Fraunces', Georgia, serif; }
        .font-playfair  { font-family: 'Playfair Display', Georgia, serif; }
        .font-manrope   { font-family: 'Manrope', system-ui, -apple-system, sans-serif; }
        .font-jakarta   { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }

        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track { animation: marqueeScroll 38s linear infinite; }
        .marquee-track:hover { animation-play-state: paused; }


        .pg-paper {
          background-color: #ffffff;
          background-image:
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='136' height='136' viewBox='0 0 136 136' fill='none'%3E%3Cpath d='M0 0.5 H136 M0.5 0 V136' stroke='%238A6B2D' stroke-opacity='0.11' stroke-width='1'/%3E%3Cpath d='M44 74 L68 52 L92 74' stroke='%238A6B2D' stroke-opacity='0.26' stroke-width='1.5'/%3E%3Cpath d='M52 74 L68 59 L84 74' stroke='%230D1F17' stroke-opacity='0.16' stroke-width='1.1'/%3E%3Cpath d='M68 38 V44 M65 41 H71' stroke='%238A6B2D' stroke-opacity='0.22' stroke-width='1'/%3E%3C/svg%3E");
          background-size: 136px 136px;
        }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
            transform: none !important;
          }
        }
      ` }} />
      {children}
    </div>
  );
}
