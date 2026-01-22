import { motion } from "framer-motion";

export default function ADHDArchitecture() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
    <svg
        viewBox="0 0 900 420"
        className="w-full h-auto border rounded-2xl p-6 bg-white"
        >
        {/* Frontend */}
        <Box x="40" y="160" label="React Frontend\n(Chat UI)" />

        {/* Backend */}
        <Box x="330" y="80" label="FastAPI Backend" />
        <Box x="330" y="220" label="Rule-Based\nClinical Logic" />

        {/* ML */}
        <Box x="620" y="160" label="ML Risk\nEstimation Model" />

        {/* Arrows */}
        <Arrow from={[180, 180]} to={[330, 120]} />
        <Arrow from={[180, 180]} to={[330, 260]} />
        <Arrow from={[470, 120]} to={[620, 180]} />
        <Arrow from={[470, 260]} to={[620, 180]} />
    </svg>
    </motion.div>
  );
}

function Box({ x, y, label }) {
  return (
    <>
      <rect
        x={x}
        y={y}
        rx="14"
        ry="14"
        width="220"
        height="80"
        fill="#ffffff"
        stroke="#000"
        strokeWidth="1.5"
      />
      <text
        x={x + 110}
        y={y + 45}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill="#000"
      >
        {label.split("\n").map((line, i) => (
          <tspan key={i} x={x + 110} dy={i === 0 ? 0 : 18}>
            {line}
          </tspan>
        ))}
      </text>
    </>
  );
}

function Arrow({ from, to }) {
  return (
    <line
      x1={from[0]}
      y1={from[1]}
      x2={to[0]}
      y2={to[1]}
      stroke="#000"
      strokeWidth="1.5"
      markerEnd="url(#arrow)"
    />
  );
}
