export const projects = [
  {
    slug: "adhd-risk-screening-chatbot",
    title: "ADHD Risk Screening Chatbot",
    subtitle: "Ethical ML + Rule-Based Clinical Reasoning",
    overview:
      "A non-diagnostic ADHD risk screening chatbot designed with ethical boundaries and transparent decision logic.",
    problem:
      "Most online ADHD tools either overclaim diagnosis or ignore clinical ethics, risking harm and misinformation.",
    constraints: [
      "Non-diagnostic by design",
      "Bias-sensitive questions",
      "Low false-positive tolerance",
      "Explainable decisions",
    ],
    architecture: [
      "Rule-based clinical scoring",
      "ML model for secondary confidence estimation",
      "FastAPI backend",
      "React frontend",
    ],
    tradeoffs:
      "Chose interpretability and safety over raw accuracy. ML predictions are intentionally constrained.",
    learnings:
      "Ethical constraints significantly change system architecture. Transparency builds more trust than predictions.",
  },
  {
    slug: "pipa-personal-intelligence-system",
    title: "PIPA",
    subtitle: "Personal Intelligence & Progress Analyzer",
    overview:
      "A long-horizon AI system for planning, reflection, and cognitive load optimization.",
    problem:
      "Most productivity tools optimize tasks, not human cognition or long-term goals.",
    constraints: [
      "Low cognitive friction",
      "Long-term planning",
      "Human-in-the-loop",
    ],
    architecture: [
      "Goal decomposition engine",
      "Reflection-based feedback loops",
      "Modular AI components",
    ],
    tradeoffs:
      "Avoided automation-heavy agents to preserve user agency.",
    learnings:
      "AI should augment reasoning, not replace decision-making.",
  },
];
