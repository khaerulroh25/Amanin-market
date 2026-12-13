"use client";

import React, { useState } from "react";
import { KitaPantauLogo } from "./KitaPantauLogo";

interface HeroMockupProps {
  onOpenDemo?: () => void;
}

type NavTab = "Dashboard" | "Devices" | "Policies" | "Google Play Apps" | "Enrollment QR" | "Audit Logs";

export function HeroMockup({ onOpenDemo }: HeroMockupProps) {
  const [activeTab, setActiveTab] = useState<NavTab>("Dashboard");

  return (
    <div className="relative w-full lg:w-[calc(100%+max(2rem,(100vw-1240px)/2+2rem))] select-none lg:pb-14">
      {/* Ambient Cyan Backlight Behind Tablet */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[40px] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(0, 191, 165, 0.35), rgba(2, 132, 199, 0.14) 58%, transparent 82%)",
        }}
      />

      {/* Glowing Turquoise Desk Surface Reflection Underneath Tablet */}
      <div
        className="pointer-events-none absolute -bottom-2 left-6 right-0 h-14 rounded-full blur-2xl opacity-65"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 191, 165, 0.15) 0%, rgba(34, 235, 203, 0.4) 50%, rgba(2, 132, 199, 0.2) 100%)",
        }}
      />

      {/* Tablet Outer Bezel (No right black bezel on desktop - white screen goes flush to right edge) */}
      <div className="tablet-frame relative rounded-[26px] sm:rounded-[30px] lg:rounded-r-none p-2.5 sm:p-3.5 lg:pr-0 border border-slate-500/50 lg:border-r-0">
        {/* Glossy Glass Diagonal Reflection Overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[26px] sm:rounded-[30px] lg:rounded-r-none z-20 opacity-30"
          style={{
            background:
              "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 32%, transparent 48%)",
          }}
        />

        {/* Top Bezel Camera Sensor */}
        <div className="hidden sm:flex items-center justify-center gap-2 absolute top-1.5 left-1/2 -translate-x-1/2">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-700 ring-1 ring-slate-500/40" />
          <span className="w-1 h-1 rounded-full bg-cyan-500/40" />
        </div>

        {/* Tablet Inner Screen (Flush white edge on the right on desktop) */}
        <div className="relative z-10 rounded-[20px] sm:rounded-[22px] lg:rounded-r-none overflow-hidden bg-[#f4f7fa] flex flex-col md:flex-row shadow-inner min-h-[450px] sm:min-h-[510px] border border-slate-900/80 lg:border-r-0">
          {/* ================= LEFT DARK SIDEBAR ================= */}
          <div className="w-full md:w-[195px] xl:w-[215px] shrink-0 bg-[#071a2f] text-slate-300 flex flex-col justify-between p-3.5 sm:p-4 border-b md:border-b-0 md:border-r border-slate-800">
            <div>
              {/* Brand Header (Larger & Clearer!) */}
              <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-white/10">
                <KitaPantauLogo size="md" />
                <span className="text-xs text-slate-400 hover:text-white cursor-pointer">✕</span>
              </div>

              {/* Primary Navigation */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-1 text-[11px] sm:text-xs">
                {(
                  [
                    {
                      id: "Dashboard",
                      icon: (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z" />
                        </svg>
                      ),
                    },
                    {
                      id: "Devices",
                      icon: (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="6" y="2" width="12" height="20" rx="2" />
                          <line x1="12" y1="18" x2="12.01" y2="18" />
                        </svg>
                      ),
                    },
                    {
                      id: "Policies",
                      icon: (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      ),
                    },
                    {
                      id: "Google Play Apps",
                      icon: (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      ),
                    },
                    {
                      id: "Enrollment QR",
                      icon: (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="3" width="7" height="7" />
                          <rect x="14" y="3" width="7" height="7" />
                          <rect x="3" y="14" width="7" height="7" />
                          <path d="M14 14h7v7h-7z" />
                        </svg>
                      ),
                    },
                    {
                      id: "Audit Logs",
                      icon: (
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                        </svg>
                      ),
                    },
                  ] as const
                ).map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-[#00bfa5] to-[#009688] text-white font-semibold shadow-sm"
                          : "text-slate-300/85 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className={isActive ? "text-white" : "text-slate-400"}>
                        {item.icon}
                      </span>
                      <span className="truncate">{item.id}</span>
                    </button>
                  );
                })}
              </div>

              {/* Administration Section */}
              <div className="hidden md:block mt-4 pt-3.5 border-t border-white/10">
                <p className="px-3 text-[9.5px] font-bold tracking-wider uppercase text-slate-400/80 mb-2">
                  ADMINISTRATION
                </p>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300/80 hover:bg-white/5 cursor-pointer">
                    <svg className="w-4 h-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="9" y="14" width="7" height="7" />
                    </svg>
                    <span className="truncate">Master Cabang</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300/80 hover:bg-white/5 cursor-pointer">
                    <svg className="w-4 h-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                    <span className="truncate">Manage Users</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300/80 hover:bg-white/5 cursor-pointer">
                    <svg className="w-4 h-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="4" y="2" width="16" height="20" rx="2" />
                      <line x1="9" y1="6" x2="15" y2="6" />
                      <line x1="9" y1="10" x2="15" y2="10" />
                    </svg>
                    <span className="truncate">Kelola Enterprise</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Super Admin Profile */}
            <div className="hidden md:flex pt-3 border-t border-white/10 items-center justify-between gap-2 text-[11px] text-slate-300">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 border border-white/15 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  SA
                </div>
                <span className="truncate font-medium">Super Administrator</span>
              </div>
              <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </div>
          </div>

          {/* ================= RIGHT MAIN DASHBOARD CONTENT ================= */}
          <div className="flex-1 p-4 sm:p-5 lg:pr-8 xl:pr-12 bg-[#f8fafc] text-slate-800 flex flex-col gap-3.5">
            {/* Top Bar Title */}
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                {activeTab}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Sync Aktif
              </span>
            </div>

            {/* Top 3 KPI Metric Cards (Larger & Spacious) */}
            <div className="grid grid-cols-3 gap-3">
              {/* Total Perangkat */}
              <div className="bg-white rounded-xl p-3 sm:p-3.5 border border-slate-200/90 shadow-2xs flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#e0f7f4] text-[#00a896] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="6" y="3" width="12" height="18" rx="2" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                    Total Perangkat
                  </p>
                  <p className="text-base sm:text-xl font-extrabold text-slate-900 leading-tight">
                    1.248
                  </p>
                </div>
              </div>

              {/* Online */}
              <div className="bg-white rounded-xl p-3 sm:p-3.5 border border-slate-200/90 shadow-2xs flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                    <line x1="12" y1="20" x2="12.01" y2="20" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                    Online
                  </p>
                  <p className="text-base sm:text-xl font-extrabold text-slate-900 leading-tight">
                    1.102
                  </p>
                </div>
              </div>

              {/* Offline */}
              <div className="bg-white rounded-xl p-3 sm:p-3.5 border border-slate-200/90 shadow-2xs flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="12" r="7" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
                    Offline
                  </p>
                  <p className="text-base sm:text-xl font-extrabold text-slate-900 leading-tight">
                    146
                  </p>
                </div>
              </div>
            </div>

            {/* Main Grid: Left (Status + Table) & Right (Enrollment QR) */}
            <div className="grid grid-cols-12 gap-3.5 flex-1">
              {/* Left 8 cols */}
              <div className="col-span-12 sm:col-span-8 flex flex-col gap-3.5">
                {/* Status Perangkat Card */}
                <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs">
                  <p className="text-xs sm:text-sm font-bold text-slate-800 mb-3">
                    Status Perangkat
                  </p>
                  <div className="flex items-center justify-between gap-5">
                    {/* Larger Donut Chart SVG */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 ml-1">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="transparent"
                          stroke="#e2e8f0"
                          strokeWidth="5.8"
                        />
                        {/* Online 88% */}
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="transparent"
                          stroke="#00a884"
                          strokeWidth="5.8"
                          strokeDasharray="72 100"
                          strokeDashoffset="0"
                        />
                        {/* Dalam Enrollment */}
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="transparent"
                          stroke="#2dd4bf"
                          strokeWidth="5.8"
                          strokeDasharray="16 100"
                          strokeDashoffset="-72"
                        />
                        {/* Offline */}
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="transparent"
                          stroke="#ef4444"
                          strokeWidth="5.8"
                          strokeDasharray="6 100"
                          strokeDashoffset="-88"
                        />
                      </svg>
                    </div>

                    {/* Legend */}
                    <div className="flex-1 space-y-2.5 text-[11px] sm:text-xs">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-slate-600 font-medium">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                          Online
                        </span>
                        <span className="font-bold text-slate-800">
                          1.102 <span className="text-slate-400 font-normal ml-1">88%</span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-slate-600 font-medium">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                          Offline
                        </span>
                        <span className="font-bold text-slate-800">
                          146 <span className="text-slate-400 font-normal ml-1">12%</span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-slate-600 font-medium">
                          <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                          Dalam Enrollment
                        </span>
                        <span className="font-bold text-slate-800">
                          32 <span className="text-slate-400 font-normal ml-1">3%</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Perangkat Terbaru Table Card */}
                <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs flex-1">
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="text-xs sm:text-sm font-bold text-slate-800">
                      Perangkat Terbaru
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("Devices")}
                      className="text-[11px] font-semibold text-[#00a896] hover:underline cursor-pointer"
                    >
                      Lihat Semua
                    </button>
                  </div>

                  <div className="w-full text-[11px] sm:text-xs">
                    <div className="grid grid-cols-12 text-slate-400 font-medium pb-1.5 border-b border-slate-100">
                      <span className="col-span-5">Nama Perangkat</span>
                      <span className="col-span-4">Cabang</span>
                      <span className="col-span-3 text-right pr-2">Status</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {[
                        { name: "Samsung A24", branch: "Cabang Jakarta", online: true },
                        { name: "Redmi 12", branch: "Cabang Bandung", online: true },
                        { name: "OPPO A78", branch: "Cabang Surabaya", online: false },
                        { name: "Samsung A14", branch: "Cabang Medan", online: true },
                      ].map((row) => (
                        <div key={row.name} className="grid grid-cols-12 py-2 items-center hover:bg-slate-50/80 rounded">
                          <span className="col-span-5 font-semibold text-slate-700">{row.name}</span>
                          <span className="col-span-4 text-slate-500">{row.branch}</span>
                          <span className="col-span-3 flex justify-end">
                            {row.online ? (
                              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-semibold text-[10px]">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                Online
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-50 text-red-500 font-semibold text-[10px]">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                Offline
                              </span>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 4 cols: Enrollment QR Card */}
              <div className="hidden sm:flex sm:col-span-4 bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs flex-col items-center justify-between text-center">
                <p className="text-xs sm:text-sm font-bold text-slate-800 w-full text-left">
                  Enrollment QR
                </p>

                {/* Larger High-Contrast QR Code */}
                <div className="my-3 p-2.5 bg-white border border-slate-200 rounded-xl shadow-xs">
                  <svg className="w-24 h-24 xl:w-28 xl:h-28 text-slate-900" viewBox="0 0 33 33" fill="currentColor">
                    {/* Top-left finder */}
                    <path d="M1 1h9v9H1V1zm2 2v5h5V3H3zm1 1h3v3H4V4z" />
                    {/* Top-right finder */}
                    <path d="M23 1h9v9h-9V1zm2 2v5h5V3h-5zm1 1h3v3h-3V4z" />
                    {/* Bottom-left finder */}
                    <path d="M1 23h9v9H1v-9zm2 2v5h5v-5H3zm1 1h3v3H4v-3z" />
                    {/* Data modules */}
                    <rect x="12" y="1" width="2" height="2" />
                    <rect x="16" y="1" width="3" height="2" />
                    <rect x="12" y="5" width="2" height="4" />
                    <rect x="16" y="4" width="2" height="2" />
                    <rect x="19" y="6" width="2" height="3" />
                    <rect x="1" y="12" width="3" height="2" />
                    <rect x="6" y="12" width="4" height="2" />
                    <rect x="12" y="11" width="3" height="3" />
                    <rect x="17" y="11" width="2" height="4" />
                    <rect x="21" y="12" width="3" height="2" />
                    <rect x="26" y="12" width="2" height="3" />
                    <rect x="30" y="12" width="2" height="2" />
                    <rect x="2" y="16" width="2" height="4" />
                    <rect x="6" y="16" width="3" height="2" />
                    <rect x="11" y="16" width="4" height="2" />
                    <rect x="16" y="17" width="3" height="3" />
                    <rect x="21" y="16" width="2" height="4" />
                    <rect x="25" y="17" width="4" height="2" />
                    <rect x="12" y="21" width="2" height="4" />
                    <rect x="16" y="22" width="4" height="2" />
                    <rect x="22" y="22" width="3" height="3" />
                    <rect x="27" y="21" width="2" height="4" />
                    <rect x="30" y="23" width="2" height="3" />
                    <rect x="12" y="27" width="3" height="2" />
                    <rect x="17" y="26" width="2" height="4" />
                    <rect x="21" y="27" width="4" height="2" />
                    <rect x="26" y="28" width="3" height="3" />
                    <rect x="14" y="30" width="2" height="2" />
                    <rect x="20" y="30" width="3" height="2" />
                  </svg>
                </div>

                <div className="w-full space-y-2.5 pb-6">
                  <p className="text-[10px] text-slate-500 leading-snug px-1">
                    Scan QR untuk enrollment perangkat baru
                  </p>
                  <button
                    type="button"
                    onClick={onOpenDemo}
                    className="w-full py-2 px-3 rounded-lg bg-[#00bfa5] hover:bg-[#00a896] text-white font-semibold text-xs transition shadow-xs cursor-pointer"
                  >
                    Unduh QR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= EXTRACTED SINGLE KITAPANTAU BRAND PHONE FROM ASSET (Desktop Only) ================= */}
      <div className="hidden lg:block lg:absolute lg:-bottom-6 lg:right-8 xl:right-12 lg:w-[205px] xl:w-[225px] z-30">
        {/* Breathing Cyan Aura Behind Hero Phone */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-full blur-2xl animate-phone-aura"
          style={{
            background:
              "radial-gradient(circle, rgba(34, 235, 203, 0.42) 0%, rgba(0, 191, 165, 0.12) 65%, transparent 85%)",
          }}
        />
        <img
          src="/images/kitapantau-single-phone.png"
          alt="KitaPantau Device Management Platform Mobile App"
          className="relative z-10 w-full h-auto block select-none pointer-events-none animate-hero-phone"
        />
      </div>
    </div>
  );
}
