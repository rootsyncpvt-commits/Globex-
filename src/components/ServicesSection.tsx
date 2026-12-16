import React, { useMemo, useState } from "react";
import { ChevronRight, ChevronDown, FileText, CheckCircle2, Mail, Search } from "lucide-react";
import { CONTACT_CONFIG } from "../config/contact";
import { Language, SERVICE_CATEGORIES, ServiceOption, UI_COPY } from "../data/content";

interface ServicesSectionProps {
  lang: Language;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    edistrict: true,
  });
  const [selectedOptionId, setSelectedOptionId] = useState<string>("ed-income");
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>("ed-income");

  const toggleCategory = (catId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) => selectedCategoryFilter === "all" || cat.id === selectedCategoryFilter
    )
      .map((cat) => {
        if (!q) return cat;
        const catMatch =
          cat.title.en.toLowerCase().includes(q) ||
          cat.title.ml.toLowerCase().includes(q);
        const matchingOptions = cat.options.filter(
          (opt) =>
            catMatch ||
            opt.title.en.toLowerCase().includes(q) ||
            opt.title.ml.toLowerCase().includes(q) ||
            opt.purpose.en.toLowerCase().includes(q) ||
            opt.purpose.ml.toLowerCase().includes(q)
        );
        return { ...cat, options: matchingOptions };
      })
      .filter((cat) => cat.options.length > 0);
  }, [selectedCategoryFilter, query]);

  const allVisibleOptions = useMemo(
    () => filteredCategories.flatMap((c) => c.options),
    [filteredCategories]
  );

  const activeOption: ServiceOption | undefined = useMemo(() => {
    return (
      allVisibleOptions.find((o) => o.id === selectedOptionId) ||
      allVisibleOptions[0]
    );
  }, [allVisibleOptions, selectedOptionId]);

  const activeCategoryTitle = useMemo(() => {
    if (!activeOption) return "";
    const cat = SERVICE_CATEGORIES.find((c) =>
      c.options.some((o) => o.id === activeOption.id)
    );
    return cat ? cat.title[lang] : "";
  }, [activeOption, lang]);

  const handleSelectOption = (optionId: string) => {
    setSelectedOptionId(optionId);
    setMobileExpandedId((prev) => (prev === optionId ? null : optionId));
  };

  const renderDetailCard = (option: ServiceOption, categoryTitle: string) => {
    const mailSubject = encodeURIComponent(
      `Service Request: ${option.title.en} (${CONTACT_CONFIG.brandName})`
    );
    return (
      <div className="space-y-5">
        <div>
          {categoryTitle && (
            <p className="text-[11.5px] text-emerald-800 font-medium mb-1">
              {categoryTitle}
            </p>
          )}
          <h3 className="text-[17px] sm:text-[18px] font-medium text-slate-900 leading-[1.35]">
            {option.title[lang]}
          </h3>
        </div>

        {/* Purpose & What It Enables */}
        <div className="space-y-2 pt-3 border-t border-slate-100">
          <h4 className="text-[13px] font-medium text-slate-900">
            {UI_COPY.services.purposeTitle[lang]}
          </h4>
          <p className="text-[13.5px] text-slate-600 leading-[1.65]">
            {option.purpose[lang]}
          </p>
        </div>

        {/* Concrete Outcomes / Where It Helps */}
        <div className="space-y-2 pt-3 border-t border-slate-100">
          <h4 className="text-[13px] font-medium text-slate-900">
            {UI_COPY.services.outcomesTitle[lang]}
          </h4>
          <ul className="space-y-1.5">
            {option.outcomes[lang].map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-[13px] text-slate-600 leading-[1.55]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800 shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Required Documents Checklist */}
        <div className="space-y-2 pt-3 border-t border-slate-100">
          <h4 className="text-[13px] font-medium text-slate-900">
            {UI_COPY.services.docsTitle[lang]}
          </h4>
          <ul className="space-y-1.5">
            {option.requiredDocs[lang].map((doc, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-[13px] text-slate-700 leading-[1.55]"
              >
                <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 border-t border-slate-100">
          <a
            href={`mailto:${CONTACT_CONFIG.email}?subject=${mailSubject}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-800 text-white text-[13px] font-medium hover:bg-emerald-900 transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{UI_COPY.services.inquireAction[lang]}</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <section id="services" className="py-12 sm:py-16 border-b border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-7">
          <p className="text-[12.5px] font-medium text-emerald-800 mb-2">
            {UI_COPY.services.eyebrow[lang]}
          </p>
          <h2 className="text-[20px] sm:text-[24px] font-medium text-slate-900 leading-[1.35] text-balance mb-3">
            {UI_COPY.services.heading[lang]}
          </h2>
          <p className="text-[14px] text-slate-600 leading-[1.65]">
            {UI_COPY.services.subtitle[lang]}
          </p>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
          <div
            role="tablist"
            aria-label={UI_COPY.services.eyebrow[lang]}
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/60 rounded-lg w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryFilter === "all"}
              onClick={() => setSelectedCategoryFilter("all")}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategoryFilter === "all"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {UI_COPY.services.allFilter[lang]}
            </button>
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategoryFilter(cat.id);
                    setExpandedCategories((prev) => ({ ...prev, [cat.id]: true }));
                    if (cat.options[0]) {
                      setSelectedOptionId(cat.options[0].id);
                      setMobileExpandedId(cat.options[0].id);
                    }
                  }}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat.title[lang]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-60 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "en"
                  ? "Search certificate or work..."
                  : "സേവനം തിരയുക..."
              }
              aria-label={lang === "en" ? "Search services" : "സേവനം തിരയുക"}
              className="w-full pl-9 pr-3 py-2 text-[13px] bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-800 transition-colors"
            />
          </div>
        </div>

        {/* Main Headings + Clickable Options + Purpose & Required Documents Panel */}
        {filteredCategories.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Main Headings with Click-to-Expand Options Underneath */}
            <div className="lg:col-span-6 space-y-3.5">
              {filteredCategories.map((category) => {
                const isCatOpen =
                  query.trim().length > 0 ||
                  selectedCategoryFilter !== "all" ||
                  Boolean(expandedCategories[category.id]);

                return (
                  <div
                    key={category.id}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    {/* Main Heading (Click to expand/collapse options) */}
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isCatOpen}
                      className={`w-full px-4 py-3.5 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                        isCatOpen
                          ? "bg-[#FAFAF9] border-b border-slate-200/80"
                          : "bg-white hover:bg-[#FAFAF9]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-[14.5px] font-medium text-slate-900">
                            {category.title[lang]}
                          </h3>
                          <span className="text-[11.5px] text-slate-500 tabular-nums shrink-0">
                            ({category.options.length})
                          </span>
                        </div>
                        <p className="text-[12.5px] text-slate-500 mt-0.5">
                          {category.subtitle[lang]}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          isCatOpen ? "rotate-180 text-emerald-800" : ""
                        }`}
                      />
                    </button>

                    {/* Clickable Options List */}
                    {isCatOpen && (
                      <div className="divide-y divide-slate-100">
                        {category.options.map((option) => {
                          const isDesktopSelected = activeOption?.id === option.id;
                          const isMobileOpen = mobileExpandedId === option.id;

                          return (
                            <div key={option.id}>
                              <button
                                type="button"
                                onClick={() => handleSelectOption(option.id)}
                                aria-expanded={isMobileOpen}
                                className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                                  isDesktopSelected
                                    ? "bg-emerald-800/[0.06] text-emerald-950"
                                    : "hover:bg-slate-50 text-slate-700"
                                }`}
                              >
                                <span
                                  className={`text-[13.5px] leading-snug ${
                                    isDesktopSelected ? "font-medium text-slate-900" : "font-normal"
                                  }`}
                                >
                                  {option.title[lang]}
                                </span>

                                <span className="shrink-0 text-slate-400">
                                  <ChevronRight
                                    className={`hidden lg:block w-4 h-4 transition-transform ${
                                      isDesktopSelected ? "text-emerald-800 translate-x-0.5" : ""
                                    }`}
                                  />
                                  <ChevronDown
                                    className={`lg:hidden w-4 h-4 transition-transform ${
                                      isMobileOpen ? "rotate-180 text-emerald-800" : ""
                                    }`}
                                  />
                                </span>
                              </button>

                              {/* Mobile Inline Detail Expansion right under tapped option */}
                              {isMobileOpen && (
                                <div className="lg:hidden px-4 pb-5 pt-3 bg-[#FAFAF9] border-t border-slate-100">
                                  {renderDetailCard(option, category.title[lang])}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column (Desktop): Sticky Detail View for Selected Option */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-20">
              {activeOption ? (
                <div className="p-6 rounded-xl border border-slate-200 bg-white">
                  {renderDetailCard(activeOption, activeCategoryTitle)}
                </div>
              ) : (
                <div className="p-6 rounded-xl border border-slate-200 bg-white text-center text-[13.5px] text-slate-500">
                  {UI_COPY.services.tapHint[lang]}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-xl border border-slate-200 bg-white text-center">
            <p className="text-[13.5px] text-slate-600">
              {lang === "en"
                ? "No matching service found. Email Globexupdates@gmail.com for any custom Kerala documentation need."
                : "തിരയുന്ന സേവനം കണ്ടെത്താനായില്ല. മറ്റേതെങ്കിലും രേഖകൾക്കായി Globexupdates@gmail.com വഴി ബന്ധപ്പെടാം."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
