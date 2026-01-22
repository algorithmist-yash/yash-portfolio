import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="work" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16">Selected Work</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              description={project.subtitle}
              slug={project.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
