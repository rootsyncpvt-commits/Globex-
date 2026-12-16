import React from "react";
import { Star } from "lucide-react";
import { Language, ReviewItem, UI_COPY } from "../data/content";

interface ReviewsSectionProps {
  lang: Language;
  reviews: ReviewItem[];
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang, reviews }) => {
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : "5.0";

  return (
    <section id="reviews" className="py-12 sm:py-16 border-b border-slate-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <p className="text-[12.5px] font-medium text-emerald-800 mb-2">
              {UI_COPY.reviewsSection.eyebrow[lang]}
            </p>
            <h2 className="text-[20px] sm:text-[24px] font-medium text-slate-900 leading-[1.35] text-balance">
              {UI_COPY.reviewsSection.heading[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200 bg-[#FAFAF9] shrink-0">
            <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <div className="text-[13px] text-slate-700 tabular-nums">
              <span className="font-medium text-slate-900">{averageRating}</span>
              <span className="text-slate-400"> / 5.0</span>
              <span className="text-slate-400 mx-1.5">·</span>
              <span className="text-slate-500">
                {reviews.length}{" "}
                {lang === "en" ? "reviews" : "അഭിപ്രായങ്ങൾ"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="p-5 rounded-xl border border-slate-200 bg-[#FAFAF9] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= review.rating
                            ? "fill-amber-500 text-amber-500"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] text-slate-500 tabular-nums">
                    {review.date}
                  </span>
                </div>

                <p className="text-[13.5px] text-slate-700 leading-[1.65]">
                  “{review.comment[lang]}”
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px]">
                <span className="font-medium text-slate-900">{review.name}</span>
                <span className="text-slate-400" aria-hidden="true">·</span>
                <span className="text-slate-600">{review.location[lang]}</span>
                {review.serviceUsed[lang] && (
                  <>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-500">{review.serviceUsed[lang]}</span>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
