import { m } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const ROUTES = [
  { path: "/", label: "home" },
  { path: "/about", label: "about" },
  { path: "/skills", label: "skills" },
  { path: "/projects", label: "projects" },
  { path: "/contact", label: "contact" },
];

const NotFound = () => {
  const location = useLocation();
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setCursor((v) => !v), 530);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-dvh flex items-center justify-center px-4">
      <h1 className="sr-only">Page not found</h1>
      <m.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        {/* terminal window */}
        <div
          className="rounded-xl overflow-hidden shadow-2xl border border-white/[0.08]"
          style={{ background: "#0d1117" }}
        >
          {/* title bar */}
          <div className="flex items-center gap-2 px-4 h-10 bg-[#161b22] border-b border-white/[0.06] select-none">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
            <span className="ml-3 text-[11px] text-gray-400 font-mono">
              wildhan@portfolio:~
            </span>
          </div>

          {/* body */}
          <div className="p-5 sm:p-6 font-mono text-sm leading-relaxed space-y-2.5">
            {/* first command */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="text-gray-400"
            >
              $ ls <span className="text-cyan-400">{location.pathname}</span>
            </m.div>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-red-400"
            >
              ls: cannot access &apos;{location.pathname}&apos;: No such file or directory
            </m.div>

            {/* second command */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="text-gray-400"
            >
              $ which {location.pathname.slice(1) || "''"}
            </m.div>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="text-red-400"
            >
              bash: type: {location.pathname.slice(1) || "''"}: not found
            </m.div>

            {/* suggestions */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="pt-3 border-t border-white/[0.06]"
            >
              <div className="text-gray-400 mb-2">$ ls /</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {ROUTES.map((r) => (
                  <Link
                    key={r.path}
                    to={r.path}
                    className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-all hover:translate-x-1"
                  >
                    <span className="text-gray-600">-</span>
                    <span>{r.path === "/" ? "." : r.path.slice(1)}</span>
                  </Link>
                ))}
              </div>
            </m.div>

            {/* prompt */}
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="flex items-center gap-1.5 pt-0.5"
            >
              <span className="text-green-400">wildhan@portfolio</span>
              <span className="text-gray-400">:</span>
              <span className="text-cyan-400">~</span>
              <span className="text-gray-400">$</span>
              <span
                className="inline-block w-[0.55em] h-[1.1em] bg-green-400/70 transition-opacity duration-75"
                style={{ opacity: cursor ? 1 : 0 }}
              />
              <Link
                to="/"
                className="ml-2 text-gray-400 hover:text-green-400 transition-colors underline decoration-dotted underline-offset-2"
              >
                cd /
              </Link>
            </m.div>
          </div>
        </div>
      </m.div>
    </div>
  );
};

export default NotFound;
