import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      className="min-h-screen text-white pt-40 pb-20 px-6 flex items-center justify-center"
    >
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h2 className="text-blue-500 font-bold tracking-[0.3em] uppercase text-sm mb-4">
            Professional Engineer
          </h2>
          <h1 className="text-3xl md:text-7xl font-black mb-8">
            ABOUT <span className="text-blue-600">ME</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-gray-300 text-lg md:text-2xl leading-relaxed mb-8"
        >
          I am a trained Phone Engineer, Computer Engineer, and Programmer. I
          have experience in repairing mobile phones, maintaining computers, and
          installing software.
        </motion.p>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 italic border-t border-gray-900 pt-8">
                I specialize in diagnosing and fixing hardware and software
                problems in mobile phones and computers. I help people repair
                damaged devices, unlock phones, replace faulty parts, and
                install important software. My goal is to provide fast,
                reliable, and affordable solutions for customers who need their
                devices working perfectly again.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Dropdown Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="group relative inline-flex items-center justify-center bg-[#0061f2] hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-500/50"
          >
            <span>{isExpanded ? "Show Less" : "Read More"}</span>
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              animate={{ rotate: isExpanded ? 180 : 0 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </motion.svg>
          </button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-10 md:gap-20 mt-16 mb-24 border-t border-b border-gray-900 py-10 w-full max-w-4xl"
        >
          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
              50+
            </h3>
            <p className="text-gray-400 uppercase text-xs tracking-[0.2em] font-bold">
              Phones Repaired
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
              100+
            </h3>
            <p className="text-gray-400 uppercase text-xs tracking-[0.2em] font-bold">
              Happy Clients
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-black text-blue-600 mb-2">
              5+
            </h3>
            <p className="text-gray-400 uppercase text-xs tracking-[0.2em] font-bold">
              Years Experience
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
