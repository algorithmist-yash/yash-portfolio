import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ADHDArchitecture from "../diagrams/ADHDArchitecture";
import ADHDDataFlow from "../diagrams/ADHDDataFlow";
import ScrollReveal from "../components/ScrollReveal";


export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <div className="p-10">Project not found.</div>;
  }

  return (
    <article className="max-w-4xl mx-auto px-6 py-32">
      <h1 className="text-5xl font-bold mb-4">{project.title}</h1>
      <p className="text-xl text-gray-600 mb-16">{project.subtitle}</p>

      <ScrollReveal>
        <Section title="Overview">{project.overview}</Section>
      </ScrollReveal>

      <ScrollReveal>
        <Section title="Problem">{project.problem}</Section>
      </ScrollReveal>

      <ScrollReveal>
        <Section title="Constraints">
            <ul className="list-disc pl-6 space-y-2">
            {project.constraints.map((c, i) => (
                <li key={i}>{c}</li>
            ))}
            </ul>
        </Section>
      </ScrollReveal>

      <ScrollReveal>
        <Section title="Decision Flow">
          <p className="mb-8">
            Each user response flows through validated checks before contributing
            to any risk estimation. No direct diagnosis is produced.
          </p>
          <ADHDDataFlow />
        </Section>
      </ScrollReveal>

      <ScrollReveal>
        <Section title="System Architecture">
        <p className="mb-8">
            The system is intentionally designed with a strict separation between
            deterministic clinical rules and probabilistic ML estimation.
        </p>
        <ADHDArchitecture />
      </Section>
      </ScrollReveal>

      <ScrollReveal>
        <Section title="Key Trade-offs">{project.tradeoffs}</Section>
      </ScrollReveal>

      <ScrollReveal>
        <Section title="Learnings">{project.learnings}</Section>
      </ScrollReveal>

      <ScrollReveal>
        <p className="mb-8 text-gray-700">
            The system is intentionally designed with a strict separation between
            deterministic clinical rules and probabilistic ML estimation.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <ADHDArchitecture />
      </ScrollReveal>


    </article>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-24">
      <h2 className="text-3xl font-semibold mb-6">{title}</h2>
      <div className="text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}
