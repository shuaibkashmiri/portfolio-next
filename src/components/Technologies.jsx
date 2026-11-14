"use client";

import React, { useState, useEffect } from "react";
import { RiReactjsLine } from "react-icons/ri";
import {
  FaHtml5,
  FaNodeJs,
  FaGitAlt,
  FaCss3Alt,
  FaJsSquare,
  FaAws,
  FaDocker,
} from "react-icons/fa";
import {
  SiMongodb,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
  SiNestjs,
  SiExpress,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { motion } from "framer-motion";

const iconComponents = {
  FaNodeJs,
  RiReactjsLine,
  SiNextdotjs,
  TbBrandReactNative,
  SiTypescript,
  FaJsSquare,
  SiMongodb,
  SiPostgresql,
  FaHtml5,
  FaCss3Alt,
  FaAws,
  FaDocker,
  FaGitAlt,
  SiNestjs,
  SiExpress,
};

const iconVariants = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologies = () => {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTechnologies = async () => {
      try {
        const res = await fetch("/api/technologies", { cache: 'no-store' });
        const data = await res.json();
        console.log('Fetched technologies:', data); // Debug log
        setTechnologies(data);
      } catch (error) {
        console.error("Error fetching technologies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTechnologies();
  }, []);

  if (loading) {
    return (
      <div id="technologies" className="scroll-mt-24 bg-black">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-4xl md:text-5xl font-bold text-white"
        >
          Technologies
        </motion.h1>
        <div className="text-center text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div
      id="technologies"
      className="scroll-mt-24 bg-black"
    >
      {/* Section Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-4xl md:text-5xl font-bold text-white"
      >
        Technologies
      </motion.h1>

      {/* Technologies Grid */}
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 mb-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-4 sm:grid-cols-5 gap-3 md:gap-4 justify-items-center"
        >
          {technologies.map((tech, index) => {
            const Icon = iconComponents[tech.icon];
            if (!Icon) {
              console.log(`Missing icon for: ${tech.name} (${tech.icon})`);
              return null;
            }
            
            console.log(`Rendering ${tech.name} with color: ${tech.color}`);
            
            return (
              <motion.div
                key={tech._id || index}
                variants={iconVariants(tech.duration)}
                initial="initial"
                animate="animate"
                whileHover={{ scale: 1.1 }}
                className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-4 sm:p-3 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-purple-500/30 w-full max-w-[110px]"
              >
                <div className="flex flex-col items-center justify-center gap-2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-purple-500/20 rounded-lg blur-lg group-hover:blur-xl transition-all duration-300"></div>
                    <div className="relative p-2.5 sm:p-2 bg-black/50 rounded-lg">
                      <Icon className={`text-4xl sm:text-3xl ${tech.color} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                  </div>
                  <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors duration-300 text-center">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Technologies;
