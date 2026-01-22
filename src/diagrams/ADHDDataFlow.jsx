import { motion } from "framer-motion";

export default function ADHDDataFlow() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
    <svg
      viewBox="0 0 900 240"
      className="w-full h-auto border rounded-2xl p-6 bg-white"
    >
      <FlowBox x="40" label="User Responses" />
      <FlowBox x="260" label="Validated Questionnaire" />
      <FlowBox x="480" label="Rule-Based Scoring" />
      <FlowBox x="700" label="Risk Output\n(Non-Diagnostic)" />

      <FlowArrow from={150} to={260} />
      <FlowArrow from={370} to={480} />
      <FlowArrow from={590} to={700} />
    </svg>

    </motion.div>
  );
}


function FlowBox({ x, label }) {
  return (
    <>
      <rect
        x={x}
        y={80}
        width="170"
        height="70"
        rx="14"
        fill="#fff"
        stroke="#000"
        strokeWidth="1.5"
      />
      <text
        x={x + 85}
        y={115}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
      >
        {label.split("\n").map((line, i) => (
          <tspan key={i} x={x + 85} dy={i === 0 ? 0 : 18}>
            {line}
          </tspan>
        ))}
      </text>
    </>
  );
}

function FlowArrow({ from, to }) {
  return (
    <line
      x1={from}
      y1="115"
      x2={to}
      y2="115"
      stroke="#000"
      strokeWidth="1.5"
    />
  );
}
