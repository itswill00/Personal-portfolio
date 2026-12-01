import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://wldnanatayya.com";
const SITE_NAME = "Wildhan";

const PAGE_META = {
  "/": {
    title: "Muhammad Wildhan Anatayya · Front-end Developer & Interface Designer",
    description:
      "Front-end developer and interface designer building clear, confident digital experiences. Based in Ngawi, East Java, Indonesia.",
  },
  "/about": {
    title: `About · ${SITE_NAME}`,
    description:
      "Muhammad Wildhan Anatayya is a front-end developer and interface designer working end to end: research, design systems and accessible production builds.",
  },
  "/skills": {
    title: `Skills · ${SITE_NAME}`,
    description:
      "Front-end development, UI/UX design, design systems and motion, the tools Wildhan builds with every day.",
  },
  "/projects": {
    title: `Projects · ${SITE_NAME}`,
    description:
      "Selected work by Wildhan: interfaces, tools and prototypes designed and built end to end.",
  },
  "/contact": {
    title: `Contact · ${SITE_NAME}`,
    description:
      "Get in touch with Wildhan for freelance projects, collaborations or a quick hello.",
  },
};

const DEFAULT_META = {
  title: "Muhammad Wildhan Anatayya · Front-end Developer & Interface Designer",
  description:
    "Front-end developer and interface designer building clear, confident digital experiences.",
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
