import React from "react";
import "../styles/skills.css";

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <h2>Skills & Expertise</h2>
      <p className="skills-subtitle">
        Core technical areas applied across real-world AI and ML systems
      </p>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Machine Learning</h3>
          <ul>
            <li>Supervised & Unsupervised Learning</li>
            <li>Feature Engineering & Data Preprocessing</li>
            <li>Model Evaluation, Validation & Tuning</li>
            <li>Explainability & Ethical AI considerations</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Natural Language Processing</h3>
          <ul>
            <li>Text Classification & Information Extraction</li>
            <li>Tokenization, Embeddings & Vectorization</li>
            <li>LLM Prompting & Response Structuring</li>
            <li>Rule-based + ML hybrid NLP systems</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>AI Systems & Automation</h3>
          <ul>
            <li>End-to-end ML pipeline design</li>
            <li>Decision logic & agent-style reasoning</li>
            <li>Task planning & priority optimization</li>
            <li>Human-in-the-loop system design</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Backend & Deployment</h3>
          <ul>
            <li>REST API design with FastAPI</li>
            <li>Model serving & inference pipelines</li>
            <li>Backend–Frontend integration</li>
            <li>Deployment-ready system structuring</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Frontend & Visualization</h3>
          <ul>
            <li>React (Vite) for ML-driven interfaces</li>
            <li>UX for explainable AI outputs</li>
            <li>Component-based architecture</li>
            <li>Performance-conscious UI design</li>
          </ul>
        </div>

        <div className="skill-card">
          <h3>Tools & Engineering Practices</h3>
          <ul>
            <li>Python, JavaScript</li>
            <li>Git & version control workflows</li>
            <li>Modular, scalable code design</li>
            <li>Debugging, testing & iteration</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
