"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";
import { highlightAIKeywords } from "@/utils/highlightAI";

// Add scrollbar styling
const scrollbarStyles = `
  .project-description::-webkit-scrollbar {
    width: 6px;
  }
  
  .project-description::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
  }
  
  .project-description::-webkit-scrollbar-thumb {
    background: rgba(168, 85, 247, 0.6);
    border-radius: 10px;
  }
  
  .project-description::-webkit-scrollbar-thumb:hover {
    background: rgba(168, 85, 247, 0.8);
  }
`;

const ProjectCard = ({ project, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleVisitSite = (e) => {
    e.stopPropagation();
    if (project.websiteUrl && (project.websiteUrl.startsWith('http://') || project.websiteUrl.startsWith('https://'))) {
      window.open(project.websiteUrl, '_blank');
    }
  };

  const handleCardClick = () => {
    if (window.innerWidth < 768) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div
      onMouseEnter={() => window.innerWidth >= 768 && setIsFlipped(true)}
      onMouseLeave={() => window.innerWidth >= 768 && setIsFlipped(false)}
      onClick={handleCardClick}
      className="h-80 cursor-pointer"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
        }}
        className="relative w-full h-full"
      >
        {/* Front Side */}
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute w-full h-full bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-purple-500/30 flex flex-col group"
        >
          <div className="relative w-full h-40 flex-shrink-0">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4 flex-1 flex flex-col overflow-hidden relative">
            <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
              {project.title}
            </h3>
            <p className="text-gray-400 text-xs mb-3 line-clamp-2 flex-1">
              {highlightAIKeywords(project.description)}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 3).map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="rounded-full bg-purple-600/20 text-purple-400 px-2 py-0.5 text-xs font-medium border border-purple-600/30"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="rounded-full bg-purple-600/30 text-purple-300 px-2 py-0.5 text-xs font-bold border border-purple-600/50">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="absolute w-full h-full bg-gradient-to-br from-purple-600/20 to-purple-900/20 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/30 flex flex-col p-4"
        >
          <div className="overflow-y-auto project-description flex-1">
            <h3 className="text-lg font-bold text-white mb-3">
              {project.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {highlightAIKeywords(project.description)}
            </p>
            
            {/* All Technologies */}
            <div className="mt-3">
              <p className="text-xs font-semibold text-purple-200 mb-2">Technologies Used:</p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="rounded-full bg-purple-600/30 text-purple-100 px-2.5 py-1 text-xs font-medium border border-purple-400/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          {project.websiteUrl && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleVisitSite}
              className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2.5 rounded-lg transition-colors font-medium mt-4 flex-shrink-0"
            >
              <span>Visit Site</span>
              <FaExternalLinkAlt className="text-sm" />
            </motion.button>
          )}
          {!project.websiteUrl && (
            <div className="text-center text-gray-400 text-sm py-2.5 mt-4 flex-shrink-0">
              No website available
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default function AllProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Inject scrollbar styles
    const styleSheet = document.createElement("style");
    styleSheet.textContent = scrollbarStyles;
    document.head.appendChild(styleSheet);

    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects", { cache: 'no-store' });
        const data = await res.json();
        // Sort projects by order field
        const sortedProjects = data.sort((a, b) => (a.order || 0) - (b.order || 0));
        setProjects(sortedProjects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleBack = () => {
    router.push("/#projects");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center pt-20">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p>Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
          >
            <FaArrowLeft />
            Back to Home
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-center lg:text-left">
            All Projects
          </h1>
          <p className="text-gray-400 text-base md:text-lg">
            Explore all my work and creative solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center text-gray-400 py-12">
            No projects found
          </div>
        )}
      </div>
    </div>
  );
}
