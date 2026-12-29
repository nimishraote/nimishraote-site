"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import { audienceAllowed } from "../lib/audience";

const POSTHOG_PROJECT_TOKEN = "phc_qdV8n3ssv4kjMgCAbMyx5EwuUSDrNJAcAHipoGAJK9TG";
const POSTHOG_HOST = "https://us.i.posthog.com";

const PROJECTS: Record<string, string> = {
  "moneywise-mzo6.vercel.app": "MoneyWise",
  "insightlens-red.vercel.app": "InsightLens",
  "you-are-the-coo.vercel.app": "You Are the COO",
};

function capture(event: string, properties: Record<string, string | number | boolean> = {}) {
  if (audienceAllowed()) posthog.capture(event, properties);
}

function destinationType(href: string) {
  if (href.startsWith("#")) return "section";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("/")) return "internal";
  return "external";
}

export default function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!audienceAllowed()) return;
    posthog.init(POSTHOG_PROJECT_TOKEN, {
      api_host: POSTHOG_HOST,
      before_send: event => audienceAllowed() ? event : null,
      person_profiles: "identified_only",
      capture_pageview: false,
      capture_pageleave: true,
      autocapture: true,
      session_recording: {
        maskAllInputs: true,
      },
    });
  }, []);

  useEffect(() => {
    if (!audienceAllowed()) return;
    const path = pathname || "/";

    posthog.capture("$pageview", {
      $current_url: window.location.href,
      path,
      title: document.title,
    });

    capture("site_page_view", {
      path,
      title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    if (!audienceAllowed()) return;
    const visitKey = "nimishraote_first_visit";
    const firstVisit = window.localStorage.getItem(visitKey);
    if (firstVisit) {
      capture("return_visit", { first_visit: firstVisit });
    } else {
      window.localStorage.setItem(visitKey, new Date().toISOString());
      capture("first_visit");
    }

    const engagedTimer = window.setTimeout(() => {
      capture("engaged_30_seconds", { path: window.location.pathname });
    }, 30_000);

    const reached = new Set<number>();
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.round((window.scrollY / scrollable) * 100);
      [25, 50, 75, 90].forEach((milestone) => {
        if (pct >= milestone && !reached.has(milestone)) {
          reached.add(milestone);
          capture("scroll_depth", {
            percent: milestone,
            path: window.location.pathname,
          });
        }
      });
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const element = target?.closest("a,button") as HTMLAnchorElement | HTMLButtonElement | null;
      if (!element) return;

      const label = (element.textContent || "").trim().replace(/\s+/g, " ").slice(0, 120) || "unlabeled";
      const href = element instanceof HTMLAnchorElement ? element.getAttribute("href") || "" : "";
      const section = element.closest("section")?.id || "header_or_other";

      capture("site_interaction", {
        label,
        href,
        section,
        destination_type: href ? destinationType(href) : "button",
        path: window.location.pathname,
      });

      if (href) {
        try {
          const url = new URL(href, window.location.origin);
          const project = PROJECTS[url.hostname];
          if (project) {
            capture("project_opened", {
              project,
              section,
              path: window.location.pathname,
            });
          }
        } catch {
          // Ignore malformed hrefs. The generic interaction event above is still captured.
        }

        if (href === "#contact" || href.startsWith("mailto:") || href.includes("linkedin.com/")) {
          capture("contact_interest", {
            source_label: label,
            section,
            path: window.location.pathname,
          });
        }

        if (href.startsWith("/thoughts")) {
          capture("thought_opened", {
            title: label,
            href,
            path: window.location.pathname,
          });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);

    return () => {
      window.clearTimeout(engagedTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
