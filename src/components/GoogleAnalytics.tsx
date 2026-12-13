"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

export const GA_MEASUREMENT_ID = "G-GW8QTKFDLK";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // Track client-side App Router navigations (initial pageview is sent by gtag config)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (typeof window.gtag === "function") {
      window.gtag("config", GA_MEASUREMENT_ID, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  // Delegated click tracking for key conversion CTAs (Coba Gratis, WhatsApp, Harga)
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor || typeof window.gtag !== "function") return;

      const href = anchor.getAttribute("href") || "";
      const linkText = (anchor.textContent || "").trim().slice(0, 80);
      const currentPath = window.location.pathname;

      if (href.includes("system.kitapantau.com/register")) {
        window.gtag("event", "cta_register_click", {
          page_path: currentPath,
          link_text: linkText,
          element_id: anchor.id || "register_link",
        });
      } else if (href.includes("wa.me/")) {
        window.gtag("event", "cta_whatsapp_click", {
          page_path: currentPath,
          link_text: linkText || "Floating WhatsApp",
        });
      } else if (href === "#harga" || href.endsWith("#harga")) {
        window.gtag("event", "cta_pricing_click", {
          page_path: currentPath,
          link_text: linkText,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname
          });
        `}
      </Script>
    </>
  );
}
