import { ScrollAnimation } from "@/components/ScrollAnimation";
import { fetcher } from "@/utils/helpers";
import { ExternalLink, Github, Star } from "lucide-react";
import { m } from "framer-motion";
import useSWR from "swr";

const USER = import.meta.env.VITE_GITHUB_USERNAME || "itswill00";
const REPOS_API = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`;

const EXCLUDED = new Set([USER.toLowerCase(), "personal-portfolio"]);

const cleanText = (text) => (text ? text.replace(/\s*[\u2014\u2013]\s*/g, ", ") : "");

const EASE = [0.22, 1, 0.36, 1];

const relativeTime = (iso) => {
  if (!iso) return "";
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
};

const LANG_COLOR = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Rust: "#dea584",
  Kotlin: "#A97BFF",
  Java: "#b07219",
  Python: "#3572A5",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  C: "#555555",
  "C++": "#f34b7d",
  Go: "#00ADD8",
  Dart: "#00B4AB",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Swift: "#F05138",
};

const FALLBACK = [
  {
    id: "tanzanite-ubuntu-touch",
    name: "tanzanite-ubuntu-touch",
    description:
      "Ubuntu Touch 20.04 (Halium 12) build for Xiaomi Redmi Note 14 4G, ported to a mainline-friendly kernel.",
    language: "Shell",
    stargazers_count: 1,
    topics: ["ubuntu-touch", "android", "kernel"],
    html_url: "https://github.com/itswill00/tanzanite-ubuntu-touch",
    homepage: "",
  },
  {
    id: "instagrampatchxposed",
    name: "InstagramPatchXposed",
    description:
      "LSPosed module for Instagram: privacy, clean links and media features without the clutter.",
    language: "Java",
    stargazers_count: 0,
    topics: ["lsposed", "xposed", "android"],
    html_url: "https://github.com/itswill00/InstagramPatchXposed",
    homepage: "",
  },
  {
    id: "nexavpn",
    name: "nexavpn",
    description:
      "Clean-room VPN client for Android built with Kotlin and Compose, with a FastAPI backend and WireGuard.",
    language: "Kotlin",
    stargazers_count: 0,
    topics: ["android", "kotlin", "wireguard"],
    html_url: "https://github.com/itswill00/nexavpn",
    homepage: "",
  },
  {
    id: "hyperdl",
    name: "HyperDL",
    description:
      "Minimalist social media downloader module for rooted Android devices with a Material interface.",
    language: "Python",
    stargazers_count: 0,
    topics: ["android", "python", "material"],
    html_url: "https://github.com/itswill00/HyperDL",
    homepage: "",
  },
];

const pickProjects = (repos) =>
  repos
    .filter((repo) => !repo.fork && !EXCLUDED.has(repo.name.toLowerCase()))
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.pushed_at) - new Date(a.pushed_at);
    })
    .slice(0, 6);

const gridContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 44, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE },
  },
};

const RepoCard = ({ repo }) => {
  const color = LANG_COLOR[repo.language] || "#7c6cff";
  const tags = (repo.topics || []).filter(Boolean).slice(0, 4);

  return (
    <m.div
      variants={cardVariant}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="liquid-glass rounded-2xl overflow-hidden h-full flex flex-col group"
    >
      <div
        className="relative h-28 px-5 py-4 flex flex-col justify-between overflow-hidden"
        style={{
          background: `radial-gradient(120% 140% at 15% 0%, ${color}2e, transparent 62%), linear-gradient(140deg, #121218, #0a0a0f)`,
        }}
      >
        <m.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(140% 120% at 50% 120%, ${color}30, transparent 60%)`,
          }}
        />
        <div className="flex items-center justify-between gap-3 relative">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gray-400">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: color }}
              aria-hidden="true"
            />
            {repo.language || "Code"}
          </span>
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1 font-mono text-[11px] text-gray-400 shrink-0">
              <Star className="w-3 h-3" aria-hidden="true" />
              {repo.stargazers_count}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between gap-3 relative">
          <p className="font-mono text-[11px] leading-relaxed text-gray-500 line-clamp-2">
            {tags.map((tag) => `#${tag}`).join("  ")}
          </p>
          <span className="font-mono text-[11px] text-gray-600 shrink-0">
            {relativeTime(repo.pushed_at)}
          </span>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-px opacity-60"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          }}
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold break-all mb-2">{repo.name}</h2>

        <p className="text-sm text-gray-400 mb-5 flex-grow line-clamp-3">
          {cleanText(repo.description) ||
            "No description yet. Open the repo to see the code."}
        </p>

        <div className="flex items-center gap-4 text-sm">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Code</span>
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </m.div>
  );
};

const Projects = () => {
  const { data, error, isLoading } = useSWR(REPOS_API, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
    errorRetryCount: 2,
  });

  const repos = data ? pickProjects(data) : [];
  const projects = repos.length ? repos : FALLBACK;

  return (
    <div className="min-h-dvh pt-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-8">
      <ScrollAnimation>
        <h1 className="text-4xl font-bold mb-3 gradient-text">
          Featured Projects
        </h1>
        <p className="text-gray-400 mb-12">
          Live from{" "}
          <a
            href={`https://github.com/${USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-gray-700 underline-offset-2 hover:text-white"
          >
            github.com/{USER}
          </a>
        </p>
      </ScrollAnimation>

      {isLoading && !data && (
        <m.div
          variants={gridContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {Array.from({ length: 3 }).map((_, i) => (
            <m.div
              key={i}
              variants={cardVariant}
              className="liquid-glass rounded-2xl h-80 animate-pulse opacity-60"
            />
          ))}
        </m.div>
      )}

      {error && !data && (
        <p className="text-sm text-gray-500 mb-6">
          Could not reach GitHub right now, showing a few highlights instead.
        </p>
      )}

      <m.div
        variants={gridContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <RepoCard key={project.id || project.name} repo={project} />
        ))}
      </m.div>
    </div>
  );
};

export default Projects;
