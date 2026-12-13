import React from "react";

interface KitaPantauLogoProps {
  size?: "sm" | "md" | "lg";
  centered?: boolean;
}

export function KitaPantauLogo({ size = "md", centered = false }: KitaPantauLogoProps) {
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
      {/* KitaPantau K Emblem */}
      <img
        src="/favicon.png"
        alt="Logo KitaPantau"
        className={`${iconSizes[size]} object-contain shrink-0`}
        draggable={false}
      />

      {/* Brand Text */}
      <div className={`flex flex-col ${centered ? "items-center" : "items-start"}`}>
        <span
          className={`${titleSizes[size]} font-extrabold tracking-tight bg-gradient-to-r from-[#22ebcb] via-[#00bfa5] to-[#0ea5e9] bg-clip-text text-transparent`}
        >
          KitaPantau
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
