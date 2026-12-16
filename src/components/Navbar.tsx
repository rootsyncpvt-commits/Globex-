import React, { useState, useEffect } from "react";
import { Menu, Phone, X, Mail, Instagram, Globe } from "lucide-react";
import { CONTACT_CONFIG } from "../config/contact";
import { Language, UI_COPY } from "../data/content";
import { GlobexLogo } from "./GlobexLogo";

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [callNoticeOpen, setCallNoticeOpen] = useState(false);

  const hasPhone = CONTACT_CONFIG.phone.trim().length > 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setCallNoticeOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setDrawerOpen(false);
    onNavigate(sectionId);
  };

  const handleCallClick = (e: React.MouseEvent) => {
    if (!hasPhone) {
      e.preventDefault();
      setCallNoticeOpen((prev) => !prev);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FAFAF9]/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Left: 3-line menu trigger + Logo + Brand name */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={UI_COPY.nav.menuTitle[lang]}
              aria-expanded={drawerOpen}
              className="inline-flex items-center justify-center w-10 h-10 -ml-2 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-200/60 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5 stroke-[1.75]" />
            </button>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home");
              }}
              className="flex items-center gap-2.5 text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-800 rounded"
            >
              <GlobexLogo className="w-8 h-8 shrink-0" />
              <span className="text-[15px] font-medium tracking-tight">
                {CONTACT_CONFIG.brandName}
              </span>
            </a>
          </div>

          {/* Right: Language switch + Call icon */}
          <div className="flex items-center gap-2.5 shrink-0 relative">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center bg-slate-200/70 p-0.5 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onToggleLang("en")}
                className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === "en"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                ENG
              </button>
              <button
                type="button"
                onClick={() => onToggleLang("ml")}
                className={`px-2.5 py-1 text-[11.5px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === "ml"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                ML
              </button>
            </div>

            {hasPhone ? (
              <a
                href={`tel:${CONTACT_CONFIG.phone.trim()}`}
                aria-label={UI_COPY.nav.callNowLabel[lang]}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-800 text-white hover:bg-emerald-900 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 shrink-0"
              >
                <Phone className="w-4 h-4 stroke-[1.75]" />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCallClick}
                aria-label={UI_COPY.nav.callSoonTitle[lang]}
                aria-expanded={callNoticeOpen}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-800 cursor-pointer shrink-0"
                title={UI_COPY.nav.callSoonTitle[lang]}
              >
                <Phone className="w-4 h-4 stroke-[1.75]" />
              </button>
            )}

            {/* Popover notice when phone is not yet active */}
            {callNoticeOpen && !hasPhone && (
              <div
                role="dialog"
                aria-label={UI_COPY.nav.callSoonTitle[lang]}
                className="absolute right-0 top-12 w-72 sm:w-80 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-50"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <p className="text-[13px] font-medium text-slate-900">
                    {UI_COPY.nav.callSoonTitle[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setCallNoticeOpen(false)}
                    aria-label={UI_COPY.nav.close[lang]}
                    className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[12.5px] text-slate-600 leading-relaxed mb-3">
                  {UI_COPY.nav.callSoonDesc[lang]}
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-[12px]">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 text-emerald-800 hover:underline font-medium"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{CONTACT_CONFIG.email}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Left 3-Line Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/25 backdrop-blur-[1px] transition-opacity"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label={UI_COPY.nav.menuTitle[lang]}
            className="relative w-72 max-w-[82vw] bg-white h-full border-r border-slate-200 flex flex-col justify-between p-5 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                  <GlobexLogo className="w-6 h-6" />
                  <span className="text-[14px] font-medium text-slate-900">
                    {CONTACT_CONFIG.brandName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={UI_COPY.nav.close[lang]}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleNavClick("about")}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-[14px] font-normal text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {UI_COPY.nav.about[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick("services")}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-[14px] font-normal text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {UI_COPY.nav.services[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick("contact")}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-[14px] font-normal text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  {UI_COPY.nav.contact[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick("home")}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-[13px] font-normal text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer mt-1"
                >
                  {UI_COPY.nav.home[lang]}
                </button>
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-[12.5px] text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span>{lang === "en" ? "Language" : "ഭാഷ"}</span>
                </span>
                <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-md">
                  <button
                    type="button"
                    onClick={() => onToggleLang("en")}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded cursor-pointer ${
                      lang === "en" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                    }`}
                  >
                    ENG
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleLang("ml")}
                    className={`px-2 py-0.5 text-[11px] font-medium rounded cursor-pointer ${
                      lang === "ml" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-500"
                    }`}
                  >
                    ML
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 text-[12.5px] text-slate-600">
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="flex items-center gap-2 hover:text-emerald-800 transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{CONTACT_CONFIG.email}</span>
                </a>
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-800 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>@{CONTACT_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
