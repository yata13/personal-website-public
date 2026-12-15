import React from "react";
import { Camera, Code2, Clapperboard, Box, ArrowUpRight } from "lucide-react";

// Founder portraits
const yaredImg = "https://i.postimg.cc/DywCFWpL/photo-5-2025-03-06-21-09-42.jpg";
const henokImg = "https://i.postimg.cc/YqPxHdWM/photo-2026-06-23-15-03-29.jpg";

// Sefed Studio brand colours (from the brand book)
const GOLD = "#D5A562";
const CREAM = "#EEEBE9";
const ESPRESSO = "#16110C";

const SERVICES = [
  { icon: Clapperboard, title: "Video", text: "Brand films, event coverage and social video — shot and edited in-house." },
  { icon: Camera, title: "Photo", text: "Product, portrait and event photography for brands and businesses." },
  { icon: Box, title: "3D & VFX", text: "3D animation, motion graphics and visual effects for ads and films." },
  { icon: Code2, title: "Web & Systems", text: "Websites, apps and business systems — built by our tech side." },
];

const CLIENTS = [
  "Jenboro Gym & Spa",
  "Moon Fitness Center",
  "Nesib Beauty & Spa",
  "Lola Makeup Studio",
  "Novella's Couture",
  "Enku",
];

export default function SefedStudio() {
  return (
    <section
      id="sefed-studio"
      className="my-8 md:my-12 mx-4 md:mx-10 py-12 md:py-16 px-6 md:px-12 rounded-[2.5rem] md:rounded-[4rem] relative overflow-hidden border"
      style={{ background: ESPRESSO, borderColor: "rgba(213,165,98,0.18)", color: CREAM }}
    >
      {/* Woven sefed pattern (the traditional woven tray the studio is named after) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]" aria-hidden="true">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="sefed-weave" width="56" height="56" patternUnits="userSpaceOnUse">
              <circle cx="28" cy="28" r="22" fill="none" stroke={GOLD} strokeWidth="1" />
              <circle cx="28" cy="28" r="14" fill="none" stroke={GOLD} strokeWidth="1" strokeDasharray="3 4" />
              <circle cx="28" cy="28" r="6" fill="none" stroke={GOLD} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sefed-weave)" />
        </svg>
      </div>
      <div
        className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: "rgba(213,165,98,0.18)" }}
      />

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full mb-4 border"
              style={{ borderColor: "rgba(213,165,98,0.35)", background: "rgba(213,165,98,0.08)" }}
            >
              <span className="font-bold font-sans text-[12px] select-none" style={{ color: GOLD }}>ሰ</span>
              <span className="font-mono text-[9px] tracking-widest font-extrabold uppercase" style={{ color: GOLD }}>
                My studio · ሰፌድ ስቱዲዮ
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-sans font-black tracking-tight leading-[0.95]" style={{ color: CREAM }}>
              Sefed Studio<span style={{ color: GOLD }}>.</span>
              <span className="block text-2xl md:text-4xl mt-2" style={{ color: GOLD }}>Everything Digital.</span>
            </h2>
            <p className="text-sm md:text-base mt-4 max-w-2xl leading-relaxed" style={{ color: "rgba(238,235,233,0.75)" }}>
              A creative studio in Addis Ababa that I co-founded with Henok Gebreslase. A <em>sefed</em> (ሰፌድ) is the woven
              tray found in almost every Ethiopian home — many threads woven into one. That's our team: video, photo,
              3D and code under one roof.
            </p>
          </div>

          <a
            href="https://sefeds.pro.et"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-end inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest px-5 py-3 rounded-lg transition-all hover:opacity-90 no-shutter"
            style={{ background: GOLD, color: ESPRESSO }}
          >
            Visit sefeds.pro.et
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Founders */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { img: yaredImg, role: "Tech Director", name: "Yared Tesfahun" },
              { img: henokImg, role: "Media Director · 3D & VFX", name: "Henok Gebreslase" },
            ].map((p) => (
              <div
                key={p.name}
                className="group overflow-hidden rounded-2xl border"
                style={{ borderColor: "rgba(213,165,98,0.2)", background: "rgba(238,235,233,0.03)" }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={p.img}
                    alt={`${p.name} — ${p.role}, Sefed Studio`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <span className="font-mono text-[9px] tracking-widest block font-bold uppercase" style={{ color: GOLD }}>
                    // {p.role}
                  </span>
                  <strong className="text-sm block mt-0.5" style={{ color: CREAM }}>{p.name}</strong>
                </div>
              </div>
            ))}
          </div>

          {/* Services + clients */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl p-5 border"
                  style={{ borderColor: "rgba(213,165,98,0.16)", background: "rgba(238,235,233,0.03)" }}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center mb-3"
                    style={{ background: "rgba(213,165,98,0.12)" }}
                  >
                    <Icon size={16} style={{ color: GOLD }} />
                  </div>
                  <h4 className="text-base font-bold" style={{ color: CREAM }}>{title}</h4>
                  <p className="text-[12px] leading-relaxed mt-1" style={{ color: "rgba(238,235,233,0.65)" }}>{text}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl p-5 border" style={{ borderColor: "rgba(213,165,98,0.16)" }}>
              <div className="font-mono text-[9px] tracking-[0.2em] uppercase mb-3" style={{ color: GOLD }}>
                Worked with
              </div>
              <div className="flex flex-wrap gap-2">
                {CLIENTS.map((c) => (
                  <span
                    key={c}
                    className="text-[12px] font-semibold px-3 py-1.5 rounded-full border"
                    style={{ borderColor: "rgba(238,235,233,0.14)", color: CREAM }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
