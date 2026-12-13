import React from "react";

export type ComparisonManualIcon = "list" | "refresh" | "hierarchy" | "calendar";
export type ComparisonKitaPantauIcon = "phone" | "shield" | "layers" | "check-circle";

export interface ComparisonRowItem {
  aspect: string;
  badge: string;
  manual: string;
  kitapantau: string;
  manualIcon: ComparisonManualIcon;
  kitapantauIcon: ComparisonKitaPantauIcon;
}

interface ComparisonVsSectionProps {
  id?: string;
  sectionClassName?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  leftBadge: string;
  leftTitle: string;
  leftSubtitle: string;
  leftFooter: string;
  rightMetaBadge: string;
  rightTitlePrefix: string;
  rightTitleHighlight: string;
  rightSubtitle: string;
  rows: ComparisonRowItem[];
  registerUrl: string;
}

function renderManualIcon(icon: ComparisonManualIcon) {
  switch (icon) {
    case "list":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2.5" />
          <path d="M8 8h2" />
          <path d="M13 8h3" />
          <path d="M8 12h2" />
          <path d="M13 12h3" />
          <path d="M8 16h2" />
          <path d="M13 16h3" />
        </svg>
      );
    case "refresh":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </svg>
      );
    case "hierarchy":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9.5" y="3" width="5" height="5" rx="1" />
          <rect x="3" y="16" width="5" height="5" rx="1" />
          <rect x="16" y="16" width="5" height="5" rx="1" />
          <path d="M12 8v4" />
          <path d="M5.5 16v-2.5a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5V16" />
        </svg>
      );
    case "calendar":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2.5" />
          <path d="M16 3v4" />
          <path d="M8 3v4" />
          <path d="M3 10h18" />
          <path d="m9.5 15.5 1.8 1.8 3.4-3.6" />
        </svg>
      );
  }
}

function renderKitaPantauIcon(icon: ComparisonKitaPantauIcon) {
  switch (icon) {
    case "phone":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
          <path d="M10.5 18.5h3" />
        </svg>
      );
    case "shield":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2 4 5.5v6.2c0 5.1 3.4 9.7 8 11.3 4.6-1.6 8-6.2 8-11.3V5.5L12 2Z" />
        </svg>
      );
    case "layers":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2.5 9 4.5-9 4.5-9-4.5 9-4.5Zm0 10.7 7.42-3.71L21 10.3l-9 4.5-9-4.5 1.58-.81L12 13.2Zm0 4 7.42-3.71L21 14.3l-9 4.5-9-4.5 1.58-.81L12 17.2Z" />
        </svg>
      );
    case "check-circle":
      return (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12.5 2 2 4.5-4.5" />
        </svg>
      );
  }
}

export function ComparisonVsSection({
  id = "perbandingan",
  sectionClassName = "bg-white py-16 sm:py-22 px-5 sm:px-8 border-t border-slate-200/70",
  eyebrow,
  title,
  subtitle,
  leftBadge,
  leftTitle,
  leftSubtitle,
  leftFooter,
  rightMetaBadge,
  rightTitlePrefix,
  rightTitleHighlight,
  rightSubtitle,
  rows,
  registerUrl,
}: ComparisonVsSectionProps) {
  return (
    <section id={id} className={sectionClassName}>
      <div className="max-w-[1080px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-block px-4 py-1 rounded-full bg-[#eaf6f6] border border-[#bce3e0] text-[#0f535c] text-[11px] font-bold uppercase tracking-wider">
            {eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#0c1e35] mt-3.5 tracking-tight">
            {title}
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 items-stretch">
          {/* Desktop Floating Center VS Badge */}
          <div
            className="hidden lg:flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#22ebcb] via-[#00bfa5] to-[#0d9488] border-[3.5px] border-white shadow-[0_6px_26px_rgba(0,191,165,0.45)] text-sm font-black tracking-wider text-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 select-none"
            aria-hidden="true"
          >
            VS
          </div>

          {/* LEFT CARD: Manual / Traditional (Clean White + Soft Rose Icon Boxes) */}
          <div className="rounded-[24px] border border-slate-200/90 bg-white shadow-[0_14px_45px_rgba(15,23,42,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff1f2] border border-rose-200/80 text-[#e11d48] text-[10.5px] font-extrabold uppercase tracking-wider">
                  <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                  <span>{leftBadge}</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-[26px] font-extrabold text-[#0c1e35] tracking-tight">
                {leftTitle}
              </h3>
              <p className="text-xs sm:text-[13.5px] text-slate-500 mt-1.5">
                {leftSubtitle}
              </p>

              <div className="mt-6 divide-y divide-slate-200/75 border-t border-slate-200/75">
                {rows.map((row) => (
                  <div
                    key={row.aspect}
                    className="py-4.5 flex items-start gap-4"
                  >
                    <span className="mt-0.5 shrink-0 w-11 h-11 rounded-xl bg-[#fff1f2] border border-rose-100 text-[#ef4444] flex items-center justify-center">
                      {renderManualIcon(row.manualIcon)}
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-[15px] font-bold text-[#0c1e35]">
                        {row.aspect}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
                        {row.manual}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200/75 text-xs text-slate-500 flex items-center gap-2">
              <svg className="w-4 h-4 text-[#ef4444] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>{leftFooter}</span>
            </div>
          </div>

          {/* Mobile VS Divider */}
          <div
            className="flex lg:hidden items-center justify-center -my-2 z-20"
            aria-hidden="true"
          >
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#22ebcb] via-[#00bfa5] to-[#0d9488] border-[3px] border-white shadow-[0_6px_22px_rgba(0,191,165,0.4)] text-xs font-black tracking-wider text-white">
              VS
            </span>
          </div>

          {/* RIGHT CARD: KitaPantau (Dark Teal-Navy Gradient + Corner Checkmark Icon Boxes) */}
          <div className="rounded-[24px] bg-gradient-to-br from-[#062433] via-[#041b27] to-[#03131d] text-white p-6 sm:p-8 border-[1.5px] border-[#00bfa5] shadow-[0_24px_60px_rgba(0,168,150,0.22)] relative overflow-hidden flex flex-col justify-between">
            {/* Ambient Teal Glow */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 blur-3xl"
              style={{
                background: "radial-gradient(circle, #22ebcb 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#4df0d4] text-[#042422] text-[10.5px] font-extrabold uppercase tracking-wider shadow-[0_0_16px_rgba(77,240,212,0.25)]">
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span>Direkomendasikan</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-slate-200 text-[10.5px] font-semibold">
                  <svg className="w-3.5 h-3.5 text-slate-300 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15 14" />
                  </svg>
                  <span>{rightMetaBadge}</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-[26px] font-extrabold text-white tracking-tight">
                {rightTitlePrefix}
                <span className="text-[#22ebcb]">{rightTitleHighlight}</span>
              </h3>
              <p className="text-xs sm:text-[13.5px] text-slate-300 mt-1.5">
                {rightSubtitle}
              </p>

              <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
                {rows.map((row) => (
                  <div
                    key={row.aspect}
                    className="py-4.5 flex items-start gap-4"
                  >
                    <div className="relative mt-0.5 shrink-0">
                      <span className="w-11 h-11 rounded-xl bg-[#0a3542] border border-[#145869] text-[#4df0d4] flex items-center justify-center">
                        {renderKitaPantauIcon(row.kitapantauIcon)}
                      </span>
                      <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#34d399] text-[#022c22] ring-2 ring-[#051d2a] flex items-center justify-center">
                        <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm sm:text-[15px] font-bold text-white">
                          {row.aspect}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0a3b44] border border-[#176b75] text-[#4df0d4] text-[10.5px] font-bold whitespace-nowrap">
                          {row.badge}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-300/95 mt-1 leading-relaxed">
                        {row.kitapantau}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-7 pt-2 space-y-3">
              <a
                href={registerUrl}
                className="group w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#0ea885] via-[#00bfa5] to-[#14e8be] hover:brightness-110 text-white font-bold text-sm shadow-[0_8px_24px_rgba(0,191,165,0.35)] inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <span>Coba Gratis 7 Hari</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <div className="flex items-center justify-center gap-4 text-[11.5px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#4df0d4] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="6" y="2" width="12" height="20" rx="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                  <span>Kuota 2 perangkat</span>
                </span>
                <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#4df0d4] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  <span>Tanpa kartu kredit</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
