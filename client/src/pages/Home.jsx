import Typewriter from "@/components/Typewriter";
import { CONTACT_INFO } from "@/config/contact";
import { fetcher, formatRepoCount, isTouchDevice } from "@/utils/helpers";
import { m } from "framer-motion";
import { Check, Copy, Github, Instagram, Send, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import useSWR from "swr";

const GITHUB_API = `https://api.github.com/users/${import.meta.env.VITE_GITHUB_USERNAME || "itswill00"}`;

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

const NAME = ["Wildhan", "Anatayya"];

const Home = () => {
  const [copied, setCopied] = useState(false);

  const { data: githubData } = useSWR(GITHUB_API, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
    shouldRetryOnError: true,
    errorRetryCount: 3,
  });

  const displayRepos = formatRepoCount(githubData?.public_repos ?? 0);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // silent fail
    }
  };

  const handleEmailClick = () => {
    if (isTouchDevice()) {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="relative overflow-hidden min-h-dvh flex items-center justify-center px-4 mt-7 sm:mt-0 md:mt-3 lg:mt-5">
      <div className="hero-aurora" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>

      <m.div
        variants={container}
        initial="hidden"
        animate="show"
        className="text-center relative z-10 max-w-4xl mx-auto"
      >
        <m.h1
          variants={item}
          className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 relative tracking-tighter"
        >
          {NAME.map((word, index) => (
            <span
              key={word}
              className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
            >
              <m.span
                className="inline-block"
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.15 + index * 0.09, ease: EASE }}
              >
                {word}
                {index < NAME.length - 1 ? "\u00A0" : ""}
              </m.span>
            </span>
          ))}
        </m.h1>

        <m.h2
          variants={item}
          className="text-2xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 relative tracking-tighter flex items-center justify-center flex-wrap gap-x-2"
        >
          <span className="text-gray-600 select-none font-mono text-xl sm:text-2xl md:text-3xl">
            $
          </span>
          <Typewriter
            text="I build for Android & Linux"
            speed={42}
            delay={600}
            className="align-middle"
          />
        </m.h2>

        <m.p
          variants={item}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-4 sm:mb-5 max-w-2xl mx-auto px-2 sm:px-4"
        >
          Software engineer working on Android, Linux and the tooling around
          them: app clients, kernel-adjacent modules and small utilities that
          make devices behave. Most of it lives in the open.
        </m.p>

        <m.div
          variants={item}
          className="flex flex-col items-center gap-4 sm:gap-6"
        >
          <div className="flex justify-center space-x-3 sm:space-x-4">
            <m.span
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-flex"
            >
              <Link
                to="/about"
                className="btn btn-secondary px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base group/btn"
              >
                <User
                  className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover/btn:-rotate-12"
                  aria-hidden="true"
                />
                About Me
              </Link>
            </m.span>
          </div>

          <button
            onClick={handleEmailClick}
            className="group relative flex items-center gap-2 py-2 pl-8 pr-4 hover:bg-transparent transition-all cursor-copy sm:cursor-pointer"
            aria-label={`Email: ${CONTACT_INFO.email}`}
          >
            <div className="absolute left-0 flex items-center">
              <span className="text-sm font-mono text-gray-500 group-hover:text-white transition-colors">
                &gt;_
              </span>
            </div>
            <span className="text-gray-400 group-hover:text-white transition-colors ml-4 sm:text-base">
              {CONTACT_INFO.email}
            </span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity ml-1 hidden sm:block">
              {copied ? (
                <Check className="w-4 h-4 text-green-500" aria-hidden="true" />
              ) : (
                <Copy
                  className="w-4 h-4 text-gray-400 hover:text-white transition-colors"
                  aria-hidden="true"
                />
              )}
            </div>
          </button>
        </m.div>

        <m.div
          variants={container}
          className="grid grid-cols-3 sm:flex justify-center gap-2 sm:gap-4 mt-8 sm:mt-11 w-full sm:max-w-none mx-auto"
        >
          {[
            {
              key: "github",
              href: CONTACT_INFO.github,
              label: "Visit GitHub profile",
              Icon: Github,
              value: displayRepos,
              sub: "Projects",
            },
            {
              key: "telegram",
              href: CONTACT_INFO.telegram,
              label: "Message on Telegram",
              Icon: Send,
              value: CONTACT_INFO.telegramHandle,
              sub: "Telegram",
            },
            {
              key: "instagram",
              href: CONTACT_INFO.instagram,
              label: "Instagram profile",
              Icon: Instagram,
              value: CONTACT_INFO.instagramHandle,
              sub: "Instagram",
            },
          ].map(({ key, href, label, Icon, value, sub }) => (
            <m.a
              key={key}
              variants={item}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-lens
              className="liquid-glass flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 w-full rounded-2xl px-2 py-3 sm:px-4 sm:py-3.5 text-center sm:text-left group"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 340, damping: 22 }}
              aria-label={label}
            >
              <m.div
                className="p-2.5 rounded-xl bg-white/[0.04] shrink-0 transition-colors"
                whileHover={{ rotate: -8, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
              </m.div>
              <span className="flex min-w-0 flex-col items-center sm:items-start leading-tight">
                <span className="text-[11px] sm:text-base font-semibold truncate max-w-full">
                  {value}
                </span>
                <span className="text-[10px] sm:text-xs text-gray-400 truncate">
                  {sub}
                </span>
              </span>
            </m.a>
          ))}
        </m.div>
      </m.div>
    </div>
  );
};

export default Home;
