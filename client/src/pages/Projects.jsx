import { ScrollAnimation } from "@/components/ScrollAnimation";
import { fetcher } from "@/utils/helpers";
import { ExternalLink, Github, Star } from "lucide-react";
import { m, useMotionValue, useSpring } from "framer-motion";
import useSWR from "swr";

const USER = import.meta.env.VITE_GITHUB_USERNAME || "itswill00";
const REPOS_API = `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`;

const EXCLUDED = new Set([USER.toLowerCase(), "personal-portfolio"]);

const cleanText = (text) => (text ? text.replace(/\s*[\u2014\u2013]\s*/g, ", ") : "");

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

const RepoCard = ({ repo }) => {
  const rotX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const handleTilt = (event) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotX.set(py * -5);
    rotY.set(px * 7);
  };

  const resetTilt = () => {
    rotX.set(0);
    rotY.set(0);
  };

  const color = LANG_COLOR[repo.language] || "#7c6cff";
  const tags = (repo.topics?.length ? repo.topics : [repo.language])
    .filter(Boolean)
    .slice(0, 4);
  const initial = repo.name.replace(/[^a-zA-Z0-9]/g, "").charAt(0).toUpperCase();

  return (
    <m.div
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
      style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
      className="liquid-glass rounded-2xl overflow-hidden h-full flex flex-col group"
    >
      <div
        className="relative h-36 flex items-center justify-center overflow-hidden"
        style={{
          background: `radial-gradient(120% 130% at 20% 0%, ${color}33, transparent 60%), linear-gradient(140deg, #121218, #0a0a0f)`,
        }}
      >
        <span
          className="text-6xl font-bold tracking-tight opacity-80 transition-transform duration-500 group-hover:scale-105"
          style={{ color }}
          aria-hidden="true"
        >
          {initial}
        </span>
        <div
          className="absolute inset-x-0 bottom-0 h-px opacity-60"
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-semibold break-all">{repo.name}</h3>
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1 text-xs text-gray-400 shrink-0">
              <Star className="w-3.5 h-3.5" aria-hidden="true" />
              {repo.stargazers_count}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-400 mb-4 flex-grow line-clamp-3">
          {cleanText(repo.description) ||
            "No description yet. Open the repo to see the code."}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-[11px] rounded-md bg-white/[0.06] border border-white/10 text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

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
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-8">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-3 gradient-text">
          Featured Projects
        </h2>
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="liquid-glass rounded-2xl h-80 animate-pulse opacity-60"
            />
          ))}
        </div>
      )}

      {error && !data && (
        <p className="text-sm text-gray-500 mb-6">
          Could not reach GitHub right now, showing a few highlights instead.
        </p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.id || project.name}>
            <RepoCard repo={project} />
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Projects;
