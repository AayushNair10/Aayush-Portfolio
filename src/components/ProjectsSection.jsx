import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "BentoDBMS",
    description: "A custom database management system designed for efficient data storage and query execution.",
    image: "/projects/project1.png",
    tags: [
      "C++",
      "B+ Trees",
      "Disk-Based Storage Engine",
    ],
    githubUrl: "https://github.com/AayushNair10/BentoDBMS",
  },
  {
    id: 2,
    title: "Order Matching Engine",
    description:
      "A simplified, single-threaded, in-memory trading engine supporting limit orders and cancellations.",
    image: "/projects/project2.png",
    tags: [
      "C++",
      "In-Memory Data Structures",
      "Order Matching Algorithms"
    ],
    githubUrl: "https://github.com/AayushNair10/Algorithmic-Order-Matching-Engine",
  },
  {
    id: 3,
    title: "VirtuVoyage",
    description:
      "AI-powered travel planner featuring intelligent itinerary generation and immersive 360° virtual tours.",
    image: "/projects/project3.png",
    tags: [
      "React.js",
      "FastAPI",
      "RAG Pipelines",
      "Faiss Vector Search",
      "Gemini API",
    ],
    githubUrl: "https://github.com/AayushNair10/VirtuVoyage",
  },
  {
    id: 4,
    title: "ShardedBank",
    description:
      "A fault-tolerant distributed banking system using Multi-Paxos and Two-Phase Commit for cross-shard transaction atomicity.",
    image: "/projects/project4.png",
    tags: [
      "Python",
      "Multi-Paxos",
      "Two-Phase Commit",
    ],
    githubUrl: "https://github.com/AayushNair10/ShardedBank-Distributed-Transaction-Processing-with-2PC-Multi-Paxos",
  },
  {
    id: 5,
    title: "Linear PBFT Consensus",
    description:
      "A Byzantine fault-tolerant distributed banking system tolerating up to 2 malicious nodes in a 7-node cluster, with O(n) communication and view-change recovery.",
    image: "/projects/project5.png",
    tags: [
      "Python",
      "Byzantine Fault Tolerance",
      "Distributed Consensus",
    ],
    githubUrl: "https://github.com/AayushNair10/Linear-PBFT-Consensus-for-Byzantine-Fault-Tolerance",
  },
];


export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repository"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/AayushNair10"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
