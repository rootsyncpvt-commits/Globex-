import { useEffect, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { GlobexLogo } from "./components/GlobexLogo";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ReviewsSection } from "./components/ReviewsSection";
import { ServicesSection } from "./components/ServicesSection";
import { CONTACT_CONFIG } from "./config/contact";
import { INITIAL_REVIEWS, Language, ReviewItem, UI_COPY } from "./data/content";

const REVIEWS_STORAGE_KEY = "globex_updates_reviews_v1";
const LANG_STORAGE_KEY = "globex_updates_lang_v1";

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "ml" || saved === "en") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "en";
  });

  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ReviewItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...INITIAL_REVIEWS];
        }
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const handleAddReview = (newReview: ReviewItem) => {
    setReviews((prev) => {
      const updated = [newReview, ...prev];
      try {
        const userOnly = updated.filter((r) => r.isUserSubmitted);
        localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userOnly));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-slate-800">
      <Navbar lang={lang} onToggleLang={setLang} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection lang={lang} onNavigate={handleNavigate} />
        <AboutSection lang={lang} />
        <ServicesSection lang={lang} />
        <ReviewsSection lang={lang} reviews={reviews} />
        <ContactSection lang={lang} onAddReview={handleAddReview} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <GlobexLogo className="w-5 h-5" />
              <span className="text-[14px] font-medium text-slate-900">
                {CONTACT_CONFIG.brandName}
              </span>
            </div>
            <p className="text-[12.5px] text-slate-500 max-w-md">
              {UI_COPY.footer.note[lang]}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-5 text-[13px] text-slate-600">
            <button
              type="button"
              onClick={() => handleNavigate("about")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {UI_COPY.nav.about[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate("services")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {UI_COPY.nav.services[lang]}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate("contact")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {UI_COPY.nav.contact[lang]}
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
