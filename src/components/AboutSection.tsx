import React, { useState } from "react";
import { Users, Globe2 } from "lucide-react";
import {
  ABOUT_TEAM_IMAGE,
  EXPAT_SUPPORT_IMAGE,
  Language,
  STAFF_MEMBERS,
  UI_COPY,
} from "../data/content";
import { GlobexLogo } from "./GlobexLogo";

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const [teamImgErr, setTeamImgErr] = useState(false);
  const [expatImgErr, setExpatImgErr] = useState(false);

  return (
    <section id="about" className="py-12 sm:py-16 border-b border-slate-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Intro Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-[12.5px] font-medium text-emerald-800 mb-2">
            {UI_COPY.about.eyebrow[lang]}
          </p>
          <h2 className="text-[20px] sm:text-[24px] font-medium text-slate-900 leading-[1.35] text-balance mb-4">
            {UI_COPY.about.heading[lang]}
          </h2>
          <div className="space-y-3 text-[14px] text-slate-600 leading-[1.7]">
            <p>{UI_COPY.about.body1[lang]}</p>
            <p>{UI_COPY.about.body2[lang]}</p>
          </div>
        </div>

        {/* Two Curated Photographs (Team in Kerala + NRI Abroad) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!teamImgErr ? (
                <img
                  src={ABOUT_TEAM_IMAGE}
                  alt={
                    lang === "en"
                      ? "Globex Document Solutions reception desk with staff assisting a client"
                      : "ഗ്ലോബക്സ് റിസപ്ഷൻ ഡെസ്കിൽ സേവനം നൽകുന്ന സ്റ്റാഫ് അംഗങ്ങൾ"
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setTeamImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
                  <Users className="w-7 h-7 text-slate-400 mb-2" />
                  <p className="text-[13px] text-slate-500">{UI_COPY.about.teamTitle[lang]}</p>
                </div>
              )}
            </div>
            <p className="mt-2 text-[12.5px] text-slate-500">
              {lang === "en"
                ? "Our front service counter guiding local visitors and online client requests."
                : "നേരിട്ടെത്തുന്നവർക്കും ഓൺലൈൻ അപേക്ഷകൾക്കും മാർഗ്ഗനിർദ്ദേശം നൽകുന്ന റിസപ്ഷൻ ഡെസ്ക്."}
            </p>
          </div>

          <div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!expatImgErr ? (
                <img
                  src={EXPAT_SUPPORT_IMAGE}
                  alt={
                    lang === "en"
                      ? "Globex Document Solutions staff team working at office desks"
                      : "ഗ്ലോബക്സ് ഓഫീസിൽ ഡോക്യുമെന്റ് വർക്കുകൾ ചെയ്യുന്ന സ്റ്റാഫ് ടീം"
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setExpatImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
                  <Globe2 className="w-7 h-7 text-slate-400 mb-2" />
                  <p className="text-[13px] text-slate-500">GCC &amp; Europe NRI Support</p>
                </div>
              )}
            </div>
            <p className="mt-2 text-[12.5px] text-slate-500">
              {lang === "en"
                ? "Dedicated documentation specialists processing K-Smart, e-District, and NRI files."
                : "കെ-സ്മാർട്ട്, ഇ-ഡിസ്ട്രിക്റ്റ്, പ്രവാസി രേഖകൾ എന്നിവ കൈകാര്യം ചെയ്യുന്ന ഞങ്ങളുടെ ഓഫീസ് ടീം."}
            </p>
          </div>
        </div>

        {/* Staff Desks & Brand Logo Slot */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
            <div>
              <h3 className="text-[17px] font-medium text-slate-900">
                {UI_COPY.about.teamTitle[lang]}
              </h3>
              <p className="text-[13.5px] text-slate-600 mt-1">
                {UI_COPY.about.teamSubtitle[lang]}
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-lg border border-slate-200 bg-[#FAFAF9] shrink-0">
              <GlobexLogo className="w-5 h-5" />
              <span className="text-[12px] text-slate-500">
                {UI_COPY.about.logoSlotNote[lang]}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STAFF_MEMBERS.map((desk, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-[#FAFAF9]"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-[14px] font-medium text-slate-900">
                    {desk.name[lang]}
                  </h4>
                  <span className="text-[12px] text-emerald-800 whitespace-nowrap shrink-0 tabular-nums">
                    {desk.role[lang]}
                  </span>
                </div>
                <p className="text-[13px] text-slate-600 leading-[1.6]">
                  {desk.focus[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How We Work */}
        <div className="pt-8 border-t border-slate-200">
          <h3 className="text-[16px] font-medium text-slate-900 mb-5">
            {UI_COPY.about.howTitle[lang]}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UI_COPY.about.howSteps.map((step, idx) => (
              <div key={idx} className="space-y-1.5">
                <h4 className="text-[14px] font-medium text-slate-900">
                  {step.title[lang]}
                </h4>
                <p className="text-[13px] text-slate-600 leading-[1.65]">
                  {step.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
