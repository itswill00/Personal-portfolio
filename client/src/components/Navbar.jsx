import { m, useMotionValueEvent, useScroll } from "framer-motion";
import { Code2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import TerminalPalette from "./TerminalPalette";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/skills", label: "Skills" },
  { path: "/projects", label: "Projects" },
  { path: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const lastY = useRef(0);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    lastY.current = y;
    if (Math.abs(delta) < 6) return;
    setHidden(delta > 0 && y > 140);
  });

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <m.nav
      ref={menuRef}
      className="fixed top-0 w-full z-50"
      initial={{ y: -100 }}
      animate={{ y: hidden && !isMenuOpen ? -96 : 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-xl" />

        {/* Scroll progress bar */}
        <m.div
          className="absolute bottom-0 left-0 right-0 h-[1px] origin-left z-10"
          style={{
            scaleX: scrollYProgress,
            opacity: scrollYProgress,
            background: "linear-gradient(90deg, rgba(124,108,255,0.3), rgba(124,108,255,0.8), rgba(124,108,255,0.3))",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center">
            {/* Left · Logo */}
            <div className="flex-shrink-0">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center space-x-3"
              >
                <Code2 className="w-8 h-8 text-white" aria-hidden="true" />
                <span className="text-xl font-bold text-white">Wildhan</span>
              </Link>
            </div>

            {/* Center · Full terminal bar (lg+ only) */}
            <div className="hidden lg:flex flex-1 justify-center">
              <TerminalPalette />
            </div>

            {/* Right · Nav links (md+) */}
            <div className="hidden md:flex flex-shrink-0 items-center space-x-1 ml-auto lg:ml-0">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link flex items-center gap-1.5 ${
                    location.pathname === link.path
                      ? "bg-white/15 backdrop-blur-sm"
                      : ""
                  }`}
                  aria-current={
                    location.pathname === link.path ? "page" : undefined
                  }
                >
                  {link.label}
                </Link>
              ))}

              {/* Icon-only terminal for md-lg range */}
              <div className="lg:hidden ml-1">
                <TerminalPalette iconOnly />
              </div>
            </div>

            {/* Mobile · Terminal icon + Hamburger (below md) */}
            <div className="flex md:hidden items-center ml-auto">
              <TerminalPalette iconOnly />
              <button
                className="p-2 text-gray-400 hover:text-white transition-colors"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {isMenuOpen && (
          <m.div
            className="md:hidden absolute top-full left-0 right-0 bg-black/50 backdrop-blur-xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex min-h-[44px] items-center gap-2 px-3 py-3 text-gray-400 hover:text-white transition-colors ${
                    location.pathname === link.path
                      ? "bg-white/10 backdrop-blur-sm text-white"
                      : ""
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={
                    location.pathname === link.path ? "page" : undefined
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </m.div>
        )}
      </div>
    </m.nav>
  );
};

export default Navbar;
