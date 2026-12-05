import {
  Boxes,
  Code2,
  Cpu,
  Database,
  Network,
  Server,
  Settings2,
  Shield,
  Smartphone,
  Wrench,
} from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import {
  AndroidLogo,
  BashLogo,
  ComposeLogo,
  DebianLogo,
  DockerLogo,
  FastAPILogo,
  GitLogo,
  GitHubLogo,
  GradleLogo,
  JavaLogo,
  KotlinLogo,
  LinuxLogo,
  MongoDBLogo,
  NginxLogo,
  NodeLogo,
  PythonLogo,
  TypeScriptLogo,
  UbuntuLogo,
  WireGuardLogo,
  AWSLogo,
} from "@/components/BrandIcons";
import { m } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const skills = [
  {
    category: "Languages",
    icon: <Code2 className="w-6 h-6" />,
    items: [
      { name: "Kotlin", icon: <KotlinLogo />, color: "#7F52FF" },
      { name: "Java", icon: <JavaLogo />, color: "#ED8B00" },
      { name: "Python", icon: <PythonLogo />, color: "#4B8BBE" },
      { name: "TypeScript", icon: <TypeScriptLogo />, color: "#3178C6" },
    ],
  },
  {
    category: "Android",
    icon: <Smartphone className="w-6 h-6" />,
    items: [
      { name: "Android SDK", icon: <AndroidLogo />, color: "#3DDC84" },
      { name: "Jetpack Compose", icon: <ComposeLogo />, color: "#4285F4" },
      { name: "AOSP & Halium", icon: <Boxes className="w-5 h-5" /> },
      { name: "KernelSU & Magisk", icon: <Shield className="w-5 h-5" /> },
    ],
  },
  {
    category: "Systems & Linux",
    icon: <Cpu className="w-6 h-6" />,
    items: [
      { name: "Linux kernel", icon: <LinuxLogo />, color: "#FCC624" },
      { name: "Ubuntu Touch", icon: <UbuntuLogo />, color: "#E95420" },
      { name: "Debian", icon: <DebianLogo />, color: "#D70A53" },
      { name: "systemd", icon: <Settings2 className="w-5 h-5" /> },
    ],
  },
  {
    category: "Back-End & Networking",
    icon: <Server className="w-6 h-6" />,
    items: [
      { name: "FastAPI", icon: <FastAPILogo />, color: "#05998B" },
      { name: "Node.js", icon: <NodeLogo />, color: "#5FA04E" },
      { name: "WireGuard", icon: <WireGuardLogo />, color: "#F04B4B" },
      { name: "REST APIs", icon: <Network className="w-5 h-5" /> },
    ],
  },
  {
    category: "Infrastructure",
    icon: <Database className="w-6 h-6" />,
    items: [
      { name: "Docker", icon: <DockerLogo />, color: "#2496ED" },
      { name: "Nginx", icon: <NginxLogo />, color: "#009639" },
      { name: "MongoDB", icon: <MongoDBLogo />, color: "#47A248" },
      { name: "AWS", icon: <AWSLogo />, color: "#FF9900" },
    ],
  },
  {
    category: "Tooling",
    icon: <Wrench className="w-6 h-6" />,
    items: [
      { name: "Git", icon: <GitLogo />, color: "#F05032" },
      { name: "GitHub", icon: <GitHubLogo />, color: "#FFFFFF" },
      { name: "Gradle", icon: <GradleLogo />, color: "#48C9B0" },
      { name: "Shell", icon: <BashLogo />, color: "#4EAA25" },
    ],
  },
];

const gridContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: EASE },
  },
};

const chipContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};

const chipVariant = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const Skills = () => {
  return (
    <div className="min-h-dvh pt-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-8">
      <ScrollAnimation>
        <h1 className="text-4xl font-bold mb-4 gradient-text">
          Technical Skills
        </h1>
      </ScrollAnimation>

      <ScrollAnimation delay={0.05}>
        <p className="text-gray-400 mb-12 max-w-2xl">
          The languages, platforms and tools I actually ship with, from app code
          down to the build and the boot image.
        </p>
      </ScrollAnimation>

      <m.div
        variants={gridContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skills.map((skillGroup) => (
          <m.div
            key={skillGroup.category}
            variants={cardVariant}
            className="liquid-glass p-6 rounded-2xl h-full"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-white/10 rounded-lg">{skillGroup.icon}</div>
              <h2 className="text-lg font-semibold">{skillGroup.category}</h2>
            </div>
            <m.div
              variants={chipContainer}
              className="grid grid-cols-2 gap-3"
            >
              {skillGroup.items.map((skill) => (
                <m.div
                  key={skill.name}
                  variants={chipVariant}
                  whileHover={{ y: -2, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  className="skill-chip bg-white/[0.04] border border-white/5 px-3 py-2.5 min-h-[44px] rounded-lg flex items-center gap-2 hover:bg-white/[0.08] group"
                  style={
                    skill.color
                      ? { "--chip-color": skill.color, color: skill.color }
                      : undefined
                  }
                >
                  <div
                    className={
                      skill.color
                        ? "shrink-0 group-hover:brightness-125 group-hover:scale-110 transition-all duration-300"
                        : "shrink-0 text-gray-400 group-hover:text-white transition-colors"
                    }
                  >
                    {skill.icon}
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors text-[13px] leading-tight">
                    {skill.name}
                  </span>
                </m.div>
              ))}
            </m.div>
          </m.div>
        ))}
      </m.div>
    </div>
  );
};

export default Skills;
