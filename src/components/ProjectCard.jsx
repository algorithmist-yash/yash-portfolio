import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ProjectCard({ title, description, slug }) {
  return (
    <Link to={`/projects/${slug}`}>
      <motion.div
        whileHover={{ y: -8 }}
        className="border rounded-3xl p-10 transition hover:shadow-lg"
      >
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-4 text-gray-600">{description}</p>
        <span className="inline-block mt-6 font-medium">
          Read Case Study →
        </span>
      </motion.div>
    </Link>
  );
}
