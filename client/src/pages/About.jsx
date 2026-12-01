import profileImg from "@/assets/profile/profile.jpg";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { motion } from "framer-motion";
import { Briefcase, Code2, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const achievements = [
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "10+ Projects",
    description: "Interfaces, dashboards and tools shipped",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Design + Code",
    description: "From first wireframe to production build",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Open Source",
    description: "Building in public on GitHub",
  },
];

const interests = [
  "Web Development",
  "UI/UX Design",
  "Cloud Computing",
  "DevOps",
  "Open Source",
  "Artificial Intelligence",
];

const quickFacts = [
  "24 years old, based in Ngawi, East Java",
  "Front-end development & UI/UX design",
  "Working in WIB (UTC+7)",
];

const About = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-4xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.h2 className="text-4xl font-bold mb-8 gradient-text">
          About Me
        </motion.h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-8">
        <ScrollAnimation>
          <div className="aspect-square overflow-hidden rounded-2xl">
            <img
              src={profileImg}
              alt="Muhammad Wildhan Anatayya"
              width={600}
              height={600}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <p className="mt-3 text-[11px] tracking-wide text-gray-500">
            Photo:{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Lana_Del_Rey_at_Irving_Plaza.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gray-700 underline-offset-2 hover:text-gray-300"
            >
              petercruise
            </a>{" "}
            · CC BY 2.0
          </p>
        </ScrollAnimation>

        <ScrollAnimation className="space-y-6">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              Hi, I&apos;m Wildhan, a front-end developer and interface designer.
              I care about the details that make a product feel inevitable:
              the type scale, the spacing, the timing of a transition, and the
              code underneath it all.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I work end to end: research and wireframes first, then a design
              system, then a clean, accessible build. I like projects where the
              design and the implementation are one conversation instead of two
              handoffs.
            </p>
            <p className="text-gray-300 leading-relaxed">
              These days I build with React, modern CSS and a bit of motion,
              with performance and accessibility treated as part of the design
              rather than a checklist at the end.
            </p>
          </div>

          <div className="pt-4">
            <h3 className="text-2xl font-semibold mb-4 gradient-text">
              Quick Facts
            </h3>
            <ul className="list-none space-y-3">
              {quickFacts.map((fact) => (
                <motion.li
                  key={fact}
                  className="flex items-center space-x-2 text-gray-300"
                >
                  <span className="w-2 h-2 bg-white rounded-full" />
                  <span>{fact}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex justify-start space-x-4">
            <Link
              to="/skills"
              className="px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
            >
              My Skills
            </Link>
          </div>
        </ScrollAnimation>
      </div>

      <ScrollAnimation>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Achievements
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className="liquid-glass p-6 rounded-2xl"
              >
                <div className="text-white mb-4">{achievement.icon}</div>
                <h4 className="text-xl font-semibold mb-2">
                  {achievement.title}
                </h4>
                <p className="text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollAnimation>

      <ScrollAnimation>
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-8 gradient-text">
            Areas of Interest
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {interests.map((interest) => (
              <div
                key={interest}
                className="liquid-glass p-4 rounded-xl flex items-center gap-3"
              >
                <Globe className="w-5 h-5 text-gray-400" />
                <span className="text-gray-300">{interest}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollAnimation>
    </div>
  );
};

export default About;
