import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function Home() {
  const whatsappNumber = "+2347062431453";
  const skills = ["Repair", "Unlock", "Install", "Maintain", "Coding"];

  return (
    <section className=" min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64  rounded-full blur-[120px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 max-w-4xl"
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-blue-500 font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-6 pt-15 "
        >
          Phone Engineer & Mobile Device Technician
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-4xl md:text-6xl font-black text-white leading-tight mb-8"
        >
          MGBENYA <br />
          <span className="text-blue-600 drop-shadow-[0_0_15px_rgba(37,99,235,0.3)]">
            SAMUEL
          </span>{" "}
          CHIKA
          <div className="flex flex-wrap justify-center items-center gap-4 my-8">
            {skills.map((skills, index) => (
              <div key={skills} className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-500" />

                {/* The Text */}
                <span className="text-white font-medium text-lg tracking-wide">
                  {skills}
                </span>
              </div>
            ))}
          </div>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          I am a trained Phone Engineer, Computer Engineer, and Programmer. I
          specialize in mobile phone repair, computer maintenance, and software
          installation. 
          <br></br>
          I help diagnose and fix both mobile and computer
          hardware problems while also working with software solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="flex justify-center"
        >
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white font-bold py-4 px-10 rounded-full border border-gray-800 hover:bg-gray-900 transition-all"
          >
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse text-white px-1 shadow-ig hover:gb-green-600 "></div>
            WhatsApp
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Home;
