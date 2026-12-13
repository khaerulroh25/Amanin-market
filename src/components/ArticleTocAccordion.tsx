"use client";

import React, { useState } from "react";

export interface TocSubItem {
  label: string;
}

export interface ArticleTocItem {
  id: string;
  label: string;
  subItems?: string[];
}

interface ArticleTocAccordionProps {
  items: ArticleTocItem[];
  faqTitle?: string;
}

export function ArticleTocAccordion({
  items,
  faqTitle = "Pertanyaan Umum",
}: ArticleTocAccordionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="rounded-2xl bg-[#eff9f6] border border-[#cbece2] overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between text-left cursor-pointer hover:bg-[#e5f6f1] transition"
      >
        <span className="text-sm sm:text-base font-extrabold text-[#0c1e35]">
          Daftar Isi
        </span>
        <svg
          className={`w-4 h-4 text-[#0c1e35] transition-transform duration-200 ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>

      {isOpen && (
        <nav
          aria-label="Daftar Isi Artikel"
          className="px-5 sm:px-6 pb-5 pt-1 space-y-2.5"
        >
          {items.map((item, idx) => (
            <div key={item.id}>
              <a
                href={`#${item.id}`}
                className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#0c1e35] hover:text-[#00897b] transition"
              >
                <span className="w-5 h-5 rounded bg-[#00a896] text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-snug">{item.label}</span>
              </a>

              {item.subItems && item.subItems.length > 0 && (
                <ul className="mt-1.5 ml-8 space-y-1 text-xs text-slate-600 list-disc pl-3">
                  {item.subItems.map((sub) => (
                    <li key={sub}>{sub}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <a
            href="#faq"
            className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#0c1e35] hover:text-[#00897b] transition"
          >
            <span className="w-5 h-5 rounded bg-[#00a896] text-white font-extrabold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              {items.length + 1}
            </span>
            <span className="leading-snug">{faqTitle}</span>
          </a>
        </nav>
      )}
    </div>
  );
}
