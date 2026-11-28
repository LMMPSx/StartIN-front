import React from "react";

export function Logo({
  compact = false,
  inverted = false,
}: {
  compact?: boolean;
  inverted?: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center ${
          inverted ? "rounded-xl bg-white p-1 shadow-xs" : ""
        }`}
      >
        <img
          src="/icons/rocket-icon.png"
          alt="StartIn"
          className="h-full w-full object-contain"
        />
      </div>
      <div>
        <div
          className={`startin-brand-wordmark font-['DM_Sans',sans-serif] flex items-center text-[20px] font-black leading-none tracking-[-.04em] ${
            inverted ? "text-white" : "text-[#111827]"
          }`}
        >
          <span>Start</span>
          <span className="startin-brand-in text-[#FEC908]">In</span>
        </div>
        {!compact && (
          <div
            className={`startin-brand-tagline font-['DM_Sans',sans-serif] mt-0.5 max-w-[145px] text-[9.5px] font-semibold leading-3 ${
              inverted ? "text-gray-400" : "text-[#475569]"
            }`}
          >
            Oportunidades que combinam com sua startup.
          </div>
        )}
      </div>
    </div>
  );
}

export function OrbitMark() {
  return (
    <div className="relative flex items-center justify-start max-w-[160px]">
      <img
        src="/icons/startin-logo-transparent.png"
        alt="StartIn Marca Oficial"
        className="w-full h-auto object-contain"
      />
    </div>
  );
}

export function StartInBrandHero() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="max-w-[180px]">
        <img
          src="/icons/startin-logo-transparent.png"
          alt="StartIn"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}
