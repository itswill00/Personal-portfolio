import { CONTACT_INFO } from "@/config/contact";
import { searchData } from "@/config/searchData";
import { AnimatePresence, m } from "framer-motion";
import { Command, Search, Terminal } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const isMac = () =>
  typeof navigator !== "undefined" &&
  (/Mac|iPod|iPhone|iPad/.test(navigator.platform) ||
    navigator.userAgentData?.platform === "macOS");

const COMMANDS = {
  home: { desc: "Go to homepage", path: "/" },
  about: { desc: "About Wildhan", path: "/about" },
  skills: { desc: "Technical skills", path: "/skills" },
  projects: { desc: "Open source projects", path: "/projects" },
  repos: { desc: "Open source projects", path: "/projects" },
  contact: { desc: "Get in touch", path: "/contact" },
  help: { desc: "Show available commands" },
  whoami: { desc: "Display identity" },
  neofetch: { desc: "System info" },
  social: { desc: "Show social links" },
  clear: { desc: "Clear terminal" },
};

const CMD_NAMES = Object.keys(COMMANDS);

const SUGGESTIONS = [
  { cmd: "help", hint: "all commands" },
  { cmd: "about", hint: "who I am" },
  { cmd: "projects", hint: "open source" },
  { cmd: "neofetch", hint: "sysinfo" },
  { cmd: "social", hint: "links" },
];

const TerminalPalette = ({ iconOnly = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [mac, setMac] = useState(false);
  const [tabMatch, setTabMatch] = useState(null);

  const inputRef = useRef(null);
  const endRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => setMac(isMac()), []);

  /* ---- global keyboard ---- */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
      if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  /* ---- auto-scroll ---- */
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  /* ---- reset on open ---- */
  useEffect(() => {
    if (!isOpen) return;
    setLines([
      { text: "Welcome to Wildhan's terminal portfolio.", type: "system" },
      { text: "Type { help } to see available commands.", type: "system" },
      { text: "Or just start typing to search pages.", type: "system" },
      { text: "", type: "blank" },
    ]);
    setInput("");
    setHistoryIdx(-1);
    setTabMatch(null);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [isOpen]);

  const addLine = useCallback((text, type = "output") => {
    setLines((prev) => [...prev, { text, type }]);
  }, []);

  /* ---- execute ---- */
  const exec = useCallback(
    (raw) => {
      const cmd = raw.trim();
      if (!cmd) return;

      setHistory((prev) => [...prev, cmd]);
      setHistoryIdx(-1);
      setTabMatch(null);

      addLine(`$ ${cmd}`, "prompt");

      const key = cmd.toLowerCase();
      const match = COMMANDS[key];

      if (!match) {
        /* search fallback */
        const q = key;
        const results = searchData.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.keywords.some((k) => k.toLowerCase().includes(q)),
        );
        if (results.length === 0) {
          addLine(`bash: ${cmd}: command not found`, "error");
          addLine(
            `Try { help } for available commands or type something to search.`,
            "system",
          );
        } else if (results.length === 1) {
          addLine(`→ ${results[0].title}`, "success");
          setTimeout(() => {
            navigate(results[0].path);
            setIsOpen(false);
          }, 200);
        } else {
          addLine(`Did you mean one of these?`, "system");
          results.forEach((r) =>
            addLine(`  ${r.title.padEnd(28)} ${r.path}`),
          );
        }
        return;
      }

      if (match.path) {
        addLine(`→ Navigating to ${match.path} ...`, "success");
        setTimeout(() => {
          navigate(match.path);
          setIsOpen(false);
        }, 200);
        return;
      }

      switch (key) {
        case "help":
          addLine("Available commands:", "system");
          Object.entries(COMMANDS).forEach(([name, info]) => {
            addLine(`  ${name.padEnd(12)} ${info.desc}`);
          });
          break;

        case "whoami":
          addLine("Muhammad Wildhan Anatayya — Software Engineer", "output");
          addLine("Android & Linux · Open source · Based in Ngawi, East Java", "output");
          break;

        case "social":
          addLine("Social links:", "system");
          addLine(`  GitHub     ${CONTACT_INFO.github}`, "output");
          addLine(`  Telegram   ${CONTACT_INFO.telegram}`, "output");
          addLine(`  Instagram  ${CONTACT_INFO.instagram}`, "output");
          addLine(`  Email      ${CONTACT_INFO.email}`, "output");
          break;

        case "neofetch":
          addLine("  ╭──────────────────────────╮", "output");
          addLine("  │                          │", "output");
          addLine("  │  wildhan@portfolio       │", "output");
          addLine("  │  ────────────────────    │", "output");
          addLine("  │  OS:       Android/Linux │", "output");
          addLine("  │  Shell:    Zsh           │", "output");
          addLine("  │  Editor:   VS Code / Nvim│", "output");
          addLine("  │  Loc:      Ngawi, Jatim  │", "output");
          addLine("  │  Uptime:   since 1999    │", "output");
          addLine("  │                          │", "output");
          addLine("  ╰──────────────────────────╯", "output");
          break;

        case "clear":
          setLines([]);
          break;

        default:
          addLine(`bash: ${cmd}: command not found`, "error");
      }
    },
    [navigate, addLine],
  );

  /* ---- input handlers ---- */
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      exec(input);
      setInput("");
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx =
        historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[historyIdx === -1 ? history.length - 1 : nextIdx]);
      // Actually let me fix this logic
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= history.length) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const matches = CMD_NAMES.filter((c) => c.startsWith(partial));
      if (matches.length === 1) {
        setInput(matches[0]);
        setTabMatch(null);
      } else if (matches.length > 1) {
        setTabMatch(matches);
      }
      return;
    }

    setTabMatch(null);
  };

  /* ---- When historyIdx changes, update input ---- */
  useEffect(() => {
    if (historyIdx >= 0 && historyIdx < history.length) {
      setInput(history[historyIdx]);
    }
  }, [historyIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ---- close overlay ---- */
  const close = useCallback(() => setIsOpen(false), []);

  /* ---- open trigger ---- */
  const open = useCallback(() => setIsOpen(true), []);

  /* ---- shared trigger button ---- */
  const triggerBtn = iconOnly ? (
    <button
      onClick={open}
      className="p-2 text-gray-400 hover:text-white transition-colors"
      aria-label="Open terminal palette (Ctrl+K)"
    >
      <Terminal className="w-4 h-4" aria-hidden="true" />
    </button>
  ) : (
    <button
      onClick={open}
      className="flex items-center justify-between gap-2 px-4 py-1.5 w-56 lg:w-72 xl:w-80 text-gray-400 hover:text-white transition-colors bg-white/10 hover:bg-white/15 rounded-lg border border-white/10 hover:border-white/20"
    >
      <span className="flex items-center gap-2">
        <Terminal className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
        <span className="text-sm">Cmd+K ...</span>
      </span>
      <span className="flex items-center gap-0.5 px-1.5 py-0.5 text-xs bg-white/10 rounded flex-shrink-0">
        {mac ? (
          <>
            <Command className="w-3 h-3" />
            <span>K</span>
          </>
        ) : (
          <span>Ctrl+K</span>
        )}
      </span>
    </button>
  );

  if (!isOpen) return triggerBtn;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 text-center">
        {/* backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={close}
          aria-hidden="true"
        />

        {/* terminal window */}
        <div className="inline-block w-full max-w-xl mt-[10vh] text-left align-middle transition-all transform">
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-xl shadow-2xl border border-white/[0.08]"
            style={{
              background: "#0d1117",
              boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
            }}
            role="dialog"
            aria-label="Terminal command palette"
          >
            {/* title bar */}
            <div className="flex items-center gap-2 px-4 h-10 bg-[#161b22] border-b border-white/[0.06] select-none">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-[11px] text-gray-500 font-mono">
                wildhan@portfolio — bash
              </span>
            </div>

            {/* body */}
            <div className="p-4 pt-3 font-mono text-sm leading-relaxed">
              {/* output */}
              <div className="max-h-[45vh] overflow-y-auto mb-3 space-y-[2px] scrollbar-thin">
                {lines.map((line, i) => {
                  if (line.type === "blank") return <div key={i} className="h-2" />;
                  return (
                    <div
                      key={i}
                      className={`whitespace-pre-wrap break-all ${
                        line.type === "error"
                          ? "text-red-400"
                          : line.type === "system"
                            ? "text-gray-500"
                            : line.type === "success"
                              ? "text-green-400"
                              : line.type === "prompt"
                                ? "text-green-300/80"
                                : "text-gray-200"
                      }`}
                    >
                      {line.text}
                    </div>
                  );
                })}

                {/* tab completions */}
                {tabMatch && tabMatch.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tabMatch.map((m) => (
                      <span
                        key={m}
                        className="px-2 py-0.5 rounded text-[11px] bg-white/5 text-gray-300"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}

                {/* suggestions */}
                {lines.length <= 4 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 pb-1 opacity-60">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s.cmd}
                        onClick={() => {
                          setInput(s.cmd);
                          inputRef.current?.focus();
                        }}
                        className="px-2 py-0.5 rounded text-[11px] bg-white/[0.06] text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        {s.cmd}
                        <span className="text-gray-600 ml-1">{s.hint}</span>
                      </button>
                    ))}
                  </div>
                )}

                <div ref={endRef} />
              </div>

              {/* input line */}
              <div className="flex items-center gap-2">
                <span className="text-green-400 shrink-0 select-none">
                  <span className="hidden sm:inline">wildhan@portfolio</span>
                  <span className="hidden sm:inline">:~$</span>
                  <span className="sm:hidden text-gray-500">$</span>
                </span>
                <div className="relative flex-1 min-w-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="w-full bg-transparent text-gray-100 outline-none border-none p-0 text-sm font-mono caret-transparent"
                    spellCheck={false}
                    autoComplete="off"
                    aria-label="Terminal input"
                  />
                  {/* custom cursor */}
                  <span
                    className="absolute top-0 left-0 pointer-events-none text-sm font-mono text-green-400/80"
                    style={{
                      transform: `translateX(${input.length}ch)`,
                    }}
                  >
                    <span className="inline-block w-[0.55em] h-[1.1em] bg-green-400/70 animate-[term-blink_0.9s_step-end_infinite]" />
                  </span>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </div>
  );
};

export default TerminalPalette;
