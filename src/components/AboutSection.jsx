import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Systems Engineer & ML Enthusiast
            </h3>

            <p className="text-muted-foreground">
              I am a Computer Science graduate student at Stony Brook University, working 
              across systems and machine learning. This past summer I was at Cloudflare, 
              building serverless orchestration for large-scale data pipelines. My experience 
              spans distributed systems, backend infrastructure, and applying ML to 
              real-world problems.
            </p>

            <p className="text-muted-foreground">
              I've worked on a research project applying generative AI to database query 
              optimization, and separately, published work on deep learning for time-series 
              and sensor data. I've also built things ranging from a SQL database engine 
              from scratch to a distributed transaction system using Multi-Paxos and 2PC — 
              and I'm currently learning OS internals by building one from scratch.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a 
                href="https://drive.google.com/uc?export=download&id=1yr4KWGzpf36fQ7PJAuaWtm_NEeHVaT3l"
                target="_blank"
                rel="noopener noreferrer"
                className="cosmic-button">
                {" "}
                Download Resume
              </a>

              <a
                href="#contact"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Machine Learning & AI</h4>
                  <p className="text-muted-foreground">
                    Published research on deep learning for time-series and sensor data, plus experience with GenAI pipelines, vector embeddings, and applied ML for systems problems.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-Stack Development</h4>
                  <p className="text-muted-foreground">
                    Creating responsive, functional applications across frontend and backend using modern frameworks and clean engineering practices.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Distributed Systems & Infrastructure</h4>
                  <p className="text-muted-foreground">
                    Built serverless orchestration at Cloudflare and a distributed transaction system using Multi-Paxos and 2PC; currently learning OS internals from the ground up.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
