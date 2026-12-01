import project1 from "@/assets/projects_img/project-1.png";
import project2 from "@/assets/projects_img/project-2.png";
import project3 from "@/assets/projects_img/project-3.png";
import project4 from "@/assets/projects_img/project-4.png";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Lumen · Mail Client",
    description:
      "An inbox designed around triage: smart filters, one-line summaries and a keyboard-first reading flow, built with React and a Node API.",
    image: project4,
    github: "https://github.com/itswill00",
    live: "",
    tags: [
      "MongoDB",
      "Express",
      "React",
      "Node",
      "JavaScript",
      "Gmail API",
      "OAuth2",
    ],
  },
  {
    id: 2,
    title: "Atlas · Book Store",
    description:
      "A book management interface with secure auth, protected routes and full CRUD, a study in making dense forms feel effortless.",
    image: project3,
    github: "https://github.com/itswill00",
    live: "",
    tags: [
      "MongoDB",
      "Express",
      "React",
      "Node",
      "Tailwind",
      "JWT",
      "Bcrypt",
      "REST API",
    ],
  },
  {
    id: 3,
    title: "Trace · Network Toolkit",
    description:
      "A command-line network toolkit: host discovery, port scanning and traceroute, with output designed to be read at a glance.",
    image: project2,
    github: "https://github.com/itswill00",
    live: "",
    tags: ["Linux", "Bash", "Networking", "Monitoring", "NMAP", "Scripting"],
  },
  {
    id: 4,
    title: "Nova · Start Page",
    description:
      "A browser start page built for focus: shortcuts, live weather and search in one calm dashboard, with a layout that adapts to any screen.",
    image: project1,
    github: "https://github.com/itswill00",
    live: "",
    tags: ["Next", "Tailwind CSS", "TypeScript", "ThreeJS", "Responsive"],
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <h2 className="text-4xl font-bold mb-12 gradient-text">
          Featured Projects
        </h2>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ScrollAnimation key={project.id}>
            <div className="bg-gray-800/50 rounded-lg overflow-hidden backdrop-blur-sm h-full flex flex-col">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                width={600}
                height={300}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-sm bg-purple-500/20 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Projects;
