import profileImg from "@/assets/profile/profile.webp";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { fetcher, formatRepoCount } from "@/utils/helpers";
import { m } from "framer-motion";
import { Cpu, Lock, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import useSWR from "swr";

const GITHUB_API = `https://api.github.com/users/${import.meta.env.VITE_GITHUB_USERNAME || "itswill00"}`;

const interests = [
  "Android Internals",
  "Linux Kernel",
  "Systems Programming",
  "Reverse Engineering",
  "Privacy & Security",
  "Self-hosting",
];

const quickFacts = [
  "24 years old, based in Ngawi, East Java",
  "Android platform, Linux and developer tooling",
  "Working in WIB (UTC+7)",
];

const About = () => {
  const { data } = useSWR(GITHUB_API, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
    errorRetryCount: 2,
  });

  const repoCount = data?.public_repos
    ? `${formatRepoCount(data.public_repos)} Repositories`
    : "Open-source Repositories";

  const achievements = [
    {
      icon: <Terminal className="w-6 h-6" />,
      title: repoCount,
      description: "Apps, modules and ports, kept in the open",
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Android & Linux",
      description: "From the app layer down to the boot image",
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Reproducible Builds",
      description: "If it cannot be rebuilt, it is not finished",
    },
  ];

  return (
    <div className="min-h-dvh pt-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-8">
      <ScrollAnimation>
        <h1 className="text-4xl font-bold mb-10 gradient-text">About Me</h1>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-10">
        <ScrollAnimation>
          <div className="aspect-square overflow-hidden rounded-2xl">
            <img
              src={profileImg}
              alt="Muhammad Wildhan Anatayya"
              width={600}
              height={600}
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        </ScrollAnimation>

        <ScrollAnimation className="space-y-6">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              Hi, I&apos;m Wildhan, a software engineer working mostly on Android
              and Linux. I like problems that sit close to the system: a device
              that will not boot, a module that has to hook the right process, a
              build that must reproduce exactly.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I work across the stack of a device project: Kotlin and Compose on
              the app side, Python and FastAPI when it needs a service, Shell and
              a lot of reading once it touches the kernel, the recovery or the
              image.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Most of what I ship is open source, from an Ubuntu Touch port for
              the Redmi Note 14 to LSPosed modules and small utilities. I care
              about clear code, reproducible builds and software that keeps
              working after the demo.
            </p>
          </div>

          <div className="pt-2">
            <h2 className="text-2xl font-semibold mb-4 gradient-text">
              Quick Facts
            </h2>
            <ul className="list-none space-y-3">
              {quickFacts.map((fact) => (
                <m.li
                  key={fact}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span>{fact}</span>
                </m.li>
              ))}
            </ul>
          </div>

          <div className="flex justify-start">
            <Link
              to="/skills"
              className="btn btn-secondary px-6 py-3 text-sm"
            >
              My Skills
            </Link>
          </div>
        </ScrollAnimation>
      </div>

      <ScrollAnimation>
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-8 gradient-text">
            What I Work On
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className="liquid-glass p-6 rounded-2xl"
              >
                <div className="text-white mb-4">{achievement.icon}</div>
                <h3 className="text-xl font-semibold mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollAnimation>

      <ScrollAnimation>
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-8 gradient-text">
            Areas of Interest
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {interests.map((interest) => (
              <div
                key={interest}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-gray-300"
              >
                {interest}
              </div>
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default About;
