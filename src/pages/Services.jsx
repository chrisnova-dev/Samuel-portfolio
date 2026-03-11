import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Battery,
  Zap,
  Unlock,
  Monitor,
  CheckCircle2,
  ChevronDown,
  Disc,
  Code
} from "lucide-react";
import { desc } from "framer-motion/client";

const services = [
  { title: "Screen Replacement", icon: <Smartphone className="w-10 h-10" /> },
  { title: "Battery Replacement", icon: <Battery className="w-10 h-10" /> },
  { title: "Charging Port Repair", icon: <Zap className="w-10 h-10" /> },
  { title: "Phone Unlocking", icon: <Unlock className="w-10 h-10" /> },
  { title: "Software Installation", icon: <Monitor className="w-10 h-10" /> },
  { title: "Programming", icon: <Code className="w-10 h-10" /> },
];

const skills = [
  {
    name: "Mobile Phone Repair",
    desc: "Expert hardware repair for iPhone, Samsung, and Android devices including motherboard work.",
  },
  {
    name: "Phone Diagnostics",
    desc: "Identifying deep-seated software bugs and hardware failures using professional tools.",
  },
  {
    name: "Accessories Installation",
    desc: "Precise fitting of screen protectors, camera lenses, and custom housing.",
  },
  {
    name: "Software Installation",
    desc: "OS updates, flashing firmware, and setting up professional enterprise apps.",
  },
  {
    name: "Device Troubleshooting",
    desc: "Step-by-step resolution for heating issues, signal loss, and crashing.",
  },
  {
    name: "Customer Service",
    desc: "Clear communication, billing transparency, and post-repair support.",
  },
  {
    name: "Computer Maintenance",
    desc: "PC/Laptop cleaning, thermal paste application, and hardware upgrades.",
  },
  {
    name: "Programming",
    desc: "We use programming skills to develop software solutions, troubleshoot system issues, and improve the performance of digital systems."
  },
];

export default function Services() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="min-h-screen text-white pt-32 pb-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold mb-4">
            OUR <span className="text-blue-600">SERVICES</span>
          </h1>
          <p className="text-gray-400 mb-16">
            We provide professional phone and computer repair services with a
            focus on quality. Every
            device is carefully repaired to ensure the best
            performance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-24">
          {services.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-gray-900 p-8 flex flex-col items-center text-center rounded-xl hover:border-blue-600 transition-all duration-500"
            >
              <div className="text-blue-500 mb-4">{item.icon}</div>
              <p className="text-gray-300 font-bold text-sm tracking-tight">
                {item.title}
              </p>
            </div>
          ))}
        </div>

        {/* --- SKILLS SECTION --- */}
        <div className="max-w-4xl mx-auto md:mx-0">
          <h1 className="text-3xl font-extrabold mb-4 text-center">
            Technical <span className="text-blue-600">Skills</span>
          </h1>

          <div className="grid md:grid-cols-2 gap-x-12">
            {skills.map((skill, index) => (
              <SkillAccordion key={index} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SkillAccordion({ skill }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-900 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left group py-2"
      >
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <span className="font-bold text-gray-200 text-lg group-hover:text-blue-500 transition">
            {skill.name}
          </span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown className="w-5 h-5 text-gray-500" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <p className="pt-2 pb-4 text-gray-400 pl-8 text-sm leading-relaxed">
              {skill.desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
