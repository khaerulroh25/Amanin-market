import React from "react";

interface AmaninLogoProps {
  size?: "sm" | "md" | "lg";
  centered?: boolean;
}

export function AmaninLogo({ size = "md", centered = false }: AmaninLogoProps) {
  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-9 h-9",
    lg: "w-14 h-14",
  };

  const titleSizes = {
    sm: "text-base",
    md: "text-[22px] leading-none",
    lg: "text-[28px] leading-none",
  };

  const subSizes = {
    sm: "text-[7px]",
    md: "text-[9px]",
    lg: "text-[10.5px]",
  };

  return (
    <div
      className={`inline-flex ${
        centered ? "flex-col items-center text-center gap-1.5" : "items-center gap-2.5"
      } select-none`}
    >
      {/* Amanin A-Shield Emblem */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
      >
        <defs>
          <linearGradient id="amaninCyanGrad" x1="8" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26f2d0" />
            <stop offset="50%" stopColor="#00bfa5" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="amaninInnerGrad" x1="20" y1="16" x2="46" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#009e88" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
          <linearGradient id="amaninShieldGrad" x1="26" y1="36" x2="38" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#26f2d0" />
            <stop offset="100%" stopColor="#00a896" />
          </linearGradient>
        </defs>
        {/* Outer A-ribbon shape */}
        <path
          d="M25.5 10.5C28.3 5.2 35.7 5.2 38.5 10.5L56.2 44.2C59.1 49.6 54.4 56 48.3 54.6L39.5 52.6C37.8 52.2 36.5 50.8 36.1 49.1L32 31L23.5 47.8C21.3 52.2 15.8 54.2 11.2 52.2C6.8 50.3 5.2 44.8 7.7 40.2L25.5 10.5Z"
          fill="url(#amaninCyanGrad)"
        />
        {/* Right leg depth shading */}
        <path
          d="M32 21L46.5 49.2C48.1 52.3 52.2 53.3 55.1 51.4C56.8 49.4 57.3 46.7 56.2 44.2L38.5 10.5C36.6 6.9 32.5 5.8 29.2 7.5L32 21Z"
          fill="url(#amaninInnerGrad)"
          opacity="0.45"
        />
        {/* Inner cutout dark space */}
        <path
          d="M32 25.5L22.2 45.2C20.9 47.8 18.1 49.5 15.2 49.8L29.5 21.5C30.6 19.3 33.4 19.3 34.5 21.5L43 38.5L32 25.5Z"
          fill="#07182d"
          opacity="0.65"
        />
        {/* Center Mini Security Shield */}
        <path
          d="M32 35L40 38.5V44.8C40 49.8 36.5 54.1 32 55.5C27.5 54.1 24 49.8 24 44.8V38.5L32 35Z"
          fill="#07182d"
        />
        <path
          d="M32 37.2L38.2 39.9V44.7C38.2 48.6 35.5 52 32 53.2C28.5 52 25.8 48.6 25.8 44.7V39.9L32 37.2Z"
          fill="url(#amaninShieldGrad)"
        />
      </svg>

      {/* Brand Text */}
      <div className={`flex flex-col ${centered ? "items-center" : "items-start"}`}>
        <span
          className={`${titleSizes[size]} font-extrabold tracking-tight bg-gradient-to-r from-[#22ebcb] via-[#00bfa5] to-[#0ea5e9] bg-clip-text text-transparent`}
        >
          Amanin
        </span>
        <span
          className={`${subSizes[size]} font-medium text-slate-300/90 tracking-wide mt-0.5`}
        >
          Mobile Management Platform
        </span>
      </div>
    </div>
  );
}
