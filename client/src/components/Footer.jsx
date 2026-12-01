import { CONTACT_INFO } from "@/config/contact";
import { Code2, Github, Instagram, Mail, Send } from "lucide-react";
import { Link } from "react-router-dom";

const pageLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const columns = [
  pageLinks.slice(0, 2),
  pageLinks.slice(2, 4),
  pageLinks.slice(4, 5),
];

const socials = [
  { href: CONTACT_INFO.github, label: "GitHub profile", Icon: Github },
  { href: CONTACT_INFO.telegram, label: "Telegram", Icon: Send },
  { href: CONTACT_INFO.instagram, label: "Instagram", Icon: Instagram },
  { href: `mailto:${CONTACT_INFO.email}`, label: "Email", Icon: Mail },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 sm:mt-24">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 py-10 sm:py-12 text-center md:text-left">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              to="/"
              className="flex items-center justify-center md:justify-start space-x-3"
            >
              <Code2 className="w-8 h-8 text-white" aria-hidden="true" />
              <span className="text-xl font-bold text-white">Wildhan</span>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs mx-auto md:mx-0">
              Front-end developer &amp; interface designer based in Ngawi, East
              Java, Indonesia.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  aria-label="Email Wildhan"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {CONTACT_INFO.telegramHandle}
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
              {columns.flat().map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Social</h3>
            <div className="flex items-center justify-center md:justify-start gap-5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col items-center justify-center gap-3 md:flex-row md:justify-between">
            <p className="text-sm text-gray-400 text-center md:text-left">
              © {currentYear} Muhammad Wildhan Anatayya. All rights reserved.
            </p>
            <span className="text-sm text-gray-400 flex items-center gap-2">
              <svg
                className="w-3 h-3"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path d="M12 1L24 22H0L12 1Z" />
              </svg>
              Wildhan · Portfolio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
