import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://wldnanatayya.com";
const SITE_NAME = "Wildhan";

const PAGE_META = {
  "/": {
    title: "Muhammad Wildhan Anatayya · Software Engineer",
    description:
      "Software engineer working on Android, Linux and developer tooling. Open-source apps, platform ports and modules, based in Ngawi, East Java, Indonesia.",
  },
  "/about": {
    title: `About · ${SITE_NAME}`,
    description:
      "Muhammad Wildhan Anatayya is a software engineer working on Android and Linux: apps in Kotlin and Compose, platform ports, kernel-adjacent modules and the tooling around them.",
  },
  "/skills": {
    title: `Skills · ${SITE_NAME}`,
    description:
      "Kotlin, Java, Python and Shell, plus the Android platform, Linux, and the tooling used to build, flash and debug devices.",
  },
  "/projects": {
    title: `Projects · ${SITE_NAME}`,
    description:
      "Open-source work by Wildhan: Android apps, platform ports, kernel-adjacent modules and small utilities.",
  },
  "/contact": {
    title: `Contact · ${SITE_NAME}`,
    description:
      "Get in touch with Wildhan about a build, a port, a collaboration or a quick hello.",
  },
};

const DEFAULT_META = {
  title: "Muhammad Wildhan Anatayya · Software Engineer",
  description:
    "Software engineer working on Android, Linux and developer tooling.",
};

const setMeta = (selector, attr, value) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

export const useSEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = PAGE_META[pathname] || DEFAULT_META;
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", `${BASE_URL}${pathname}`);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", `${BASE_URL}${pathname}`);
  }, [pathname]);
};
