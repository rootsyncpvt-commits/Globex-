import React, { useState } from "react";
import { Mail, Instagram, Phone, Globe, Check, Copy, Star } from "lucide-react";
import { CONTACT_CONFIG } from "../config/contact";
import { Language, ReviewItem, UI_COPY } from "../data/content";

interface ContactSectionProps {
  lang: Language;
  onAddReview: (review: ReviewItem) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang, onAddReview }) => {
  const [copied, setCopied] = useState(false);

  // Review Form State
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [serviceUsed, setServiceUsed] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setStatus("error");
      return;
    }

    const locText = location.trim() || (lang === "en" ? "Kerala / NRI" : "കേരളം / പ്രവാസി");
    const srvText = serviceUsed.trim() || (lang === "en" ? "Online Documentation" : "ഓൺലൈൻ സേവനം");

    const newReview: ReviewItem = {
      id: `user-rev-${Date.now()}`,
      name: name.trim(),
      location: { en: locText, ml: locText },
      serviceUsed: { en: srvText, ml: srvText },
      rating,
      comment: { en: comment.trim(), ml: comment.trim() },
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
      isUserSubmitted: true,
    };

    onAddReview(newReview);
    setName("");
    setLocation("");
    setServiceUsed("");
    setComment("");
    setRating(5);
    setStatus("success");
    setTimeout(() => setStatus("idle"), 4000);
  };

  const hasPhone = CONTACT_CONFIG.phone.trim().length > 0;
  const hasFacebook = CONTACT_CONFIG.facebook.trim().length > 0;
  const hasTwitter = CONTACT_CONFIG.twitter.trim().length > 0;
  const hasYahoo = CONTACT_CONFIG.yahoo.trim().length > 0;

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-8">
          <p className="text-[12.5px] font-medium text-emerald-800 mb-2">
            {UI_COPY.contact.eyebrow[lang]}
          </p>
          <h2 className="text-[20px] sm:text-[24px] font-medium text-slate-900 leading-[1.35] text-balance mb-3">
            {UI_COPY.contact.heading[lang]}
          </h2>
          <p className="text-[14px] text-slate-600 leading-[1.65]">
            {UI_COPY.contact.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Active & Blank Pending Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-[15px] font-medium text-slate-900">
              {UI_COPY.contact.channelsTitle[lang]}
            </h3>

            <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
              {/* Email (Active) */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-emerald-800/10 text-emerald-800 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] text-slate-500">
                      {UI_COPY.contact.emailLabel[lang]} · {UI_COPY.contact.activeLabel[lang]}
                    </p>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="text-[13.5px] font-medium text-slate-900 hover:text-emerald-800 transition-colors block truncate"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 text-[12px] text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-800" />
                      <span>{UI_COPY.contact.copiedEmail[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{UI_COPY.contact.copyEmail[lang]}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Instagram (Active) */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-emerald-800/10 text-emerald-800 flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] text-slate-500">
                      {UI_COPY.contact.instagramLabel[lang]} · {UI_COPY.contact.activeLabel[lang]}
                    </p>
                    <a
                      href={CONTACT_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13.5px] font-medium text-slate-900 hover:text-emerald-800 transition-colors block truncate"
                    >
                      @{CONTACT_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone Number (Blank slot until updated) */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-slate-500">
                    {UI_COPY.contact.phoneLabel[lang]}
                  </p>
                  {hasPhone ? (
                    <a
                      href={`tel:${CONTACT_CONFIG.phone.trim()}`}
                      className="text-[13.5px] font-medium text-slate-900 hover:text-emerald-800 tabular-nums"
                    >
                      {CONTACT_CONFIG.phone}
                    </a>
                  ) : (
                    <p className="text-[13px] text-slate-400">
                      — {UI_COPY.contact.pendingLabel[lang]}
                    </p>
                  )}
                </div>
              </div>

              {/* Facebook (Blank slot until updated) */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-slate-500">
                    {UI_COPY.contact.facebookLabel[lang]}
                  </p>
                  {hasFacebook ? (
                    <a
                      href={CONTACT_CONFIG.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13.5px] font-medium text-slate-900 hover:text-emerald-800 truncate block"
                    >
                      {CONTACT_CONFIG.facebook}
                    </a>
                  ) : (
                    <p className="text-[13px] text-slate-400">
                      — {UI_COPY.contact.pendingLabel[lang]}
                    </p>
                  )}
                </div>
              </div>

              {/* Twitter / X (Blank slot until updated) */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-slate-500">
                    {UI_COPY.contact.twitterLabel[lang]}
                  </p>
                  {hasTwitter ? (
                    <a
                      href={CONTACT_CONFIG.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13.5px] font-medium text-slate-900 hover:text-emerald-800 truncate block"
                    >
                      {CONTACT_CONFIG.twitter}
                    </a>
                  ) : (
                    <p className="text-[13px] text-slate-400">
                      — {UI_COPY.contact.pendingLabel[lang]}
                    </p>
                  )}
                </div>
              </div>

              {/* Yahoo (Blank slot until updated) */}
              <div className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] text-slate-500">
                    {UI_COPY.contact.yahooLabel[lang]}
                  </p>
                  {hasYahoo ? (
                    <a
                      href={`mailto:${CONTACT_CONFIG.yahoo}`}
                      className="text-[13.5px] font-medium text-slate-900 hover:text-emerald-800 truncate block"
                    >
                      {CONTACT_CONFIG.yahoo}
                    </a>
                  ) : (
                    <p className="text-[13px] text-slate-400">
                      — {UI_COPY.contact.pendingLabel[lang]}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Review & Comment Submission Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-6 rounded-xl border border-slate-200 bg-white">
              <h3 className="text-[16px] font-medium text-slate-900 mb-1">
                {UI_COPY.contact.reviewFormTitle[lang]}
              </h3>
              <p className="text-[13px] text-slate-600 mb-5">
                {UI_COPY.contact.reviewFormSubtitle[lang]}
              </p>

              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Star Rating Selector */}
                <div>
                  <label className="block text-[12.5px] text-slate-600 mb-1.5">
                    {UI_COPY.contact.ratingLabel[lang]}
                  </label>
                  <div className="inline-flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`${star} stars`}
                        className="p-1.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= rating
                              ? "fill-amber-500 text-amber-500"
                              : "text-slate-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-[12.5px] text-slate-500 tabular-nums">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      placeholder={UI_COPY.contact.namePlaceholder[lang]}
                      aria-label={UI_COPY.contact.namePlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-[13.5px] rounded-lg border border-slate-200 bg-[#FAFAF9] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-800 transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={UI_COPY.contact.locationPlaceholder[lang]}
                      aria-label={UI_COPY.contact.locationPlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-[13.5px] rounded-lg border border-slate-200 bg-[#FAFAF9] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-800 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={serviceUsed}
                    onChange={(e) => setServiceUsed(e.target.value)}
                    placeholder={UI_COPY.contact.servicePlaceholder[lang]}
                    aria-label={UI_COPY.contact.servicePlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-[13.5px] rounded-lg border border-slate-200 bg-[#FAFAF9] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-800 transition-colors"
                  />
                </div>

                <div>
                  <textarea
                    rows={4}
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder={UI_COPY.contact.commentPlaceholder[lang]}
                    aria-label={UI_COPY.contact.commentPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-[13.5px] rounded-lg border border-slate-200 bg-[#FAFAF9] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-800 transition-colors resize-y"
                  />
                </div>

                {status === "error" && (
                  <p className="text-[12.5px] text-rose-700" role="alert">
                    {UI_COPY.contact.reviewError[lang]}
                  </p>
                )}
                {status === "success" && (
                  <p className="text-[12.5px] text-emerald-800" role="status">
                    {UI_COPY.contact.reviewSuccess[lang]}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-emerald-800 text-white text-[13.5px] font-medium hover:bg-emerald-900 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {UI_COPY.contact.submitReview[lang]}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
