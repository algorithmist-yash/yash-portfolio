import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          I build intelligent systems<br />
          with depth, ethics,<br />
          and real-world impact.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-xl text-gray-600 max-w-2xl"
        >
          AI Systems • Ethical ML • Full-Stack Engineering
        </motion.p>

        <a
          href="#work"
          className="inline-block mt-10 px-8 py-4 bg-black text-white rounded-full font-medium hover:opacity-80 transition"
        >
          View Work
        </a>
      </div>
    </section>
  );
}
