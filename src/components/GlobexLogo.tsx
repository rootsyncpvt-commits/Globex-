import React, { useState } from "react";

interface GlobexLogoProps {
  className?: string;
}

export const OFFICIAL_LOGO_URL = "/assets/aistudio/IMG_6422_a2d7deb2.png";

export const GlobexLogo: React.FC<GlobexLogoProps> = ({ className = "w-7 h-7" }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-md bg-emerald-800/10 text-emerald-900 font-medium text-[11px] ${className}`}
        aria-hidden="true"
      >
        G
      </span>
    );
  }

  return (
    <img
      src={OFFICIAL_LOGO_URL}
      alt="Globex logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`rounded-md object-contain bg-white border border-slate-200/80 p-0.5 ${className}`}
    />
  );
};
