import React, { useState } from "react";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { HERO_IMAGE, Language, UI_COPY } from "../data/content";

interface HeroSectionProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[12.5px] text-slate-500 mb-3 tracking-normal">
              {UI_COPY.hero.regions[lang]}
            </p>

            <h1 className="text-[24px] sm:text-[30px] font-medium text-slate-900 leading-[1.32] tracking-tight text-balance mb-4">
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p className="text-[14px] sm:text-[14.5px] text-slate-600 leading-[1.7] mb-6 max-w-xl">
              {UI_COPY.hero.subtext[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate("services")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-800 text-white text-[13.5px] font-medium hover:bg-emerald-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800"
              >
                <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-[13.5px] font-normal hover:text-slate-950 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-800"
              >
                {UI_COPY.hero.ctaSecondary[lang]}
              </button>
            </div>
          </div>

          {/* Right Curated Hero Image */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[220px] sm:min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt={UI_COPY.hero.imageCaption[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-emerald-50/40">
                  <FileCheck2 className="w-8 h-8 text-emerald-800/70 mb-2" />
                  <p className="text-[13px] text-slate-600">{UI_COPY.hero.imageCaption[lang]}</p>
                </div>
              )}
            </div>
            <p className="mt-2 text-[12px] text-slate-500">
              {UI_COPY.hero.imageCaption[lang]}
            </p>
          </div>
        </div>

        {/* Clean 4-column Trust Metrics Row */}
        <div className="mt-10 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {UI_COPY.stats.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-[20px] sm:text-[22px] font-medium text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="text-[13px] font-medium text-slate-700">
                {item.label[lang]}
              </p>
              <p className="text-[12px] text-slate-500">
                {item.note[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
