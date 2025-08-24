// components/sections/Projects/ProjectCard.tsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    tech: string[];
    liveUrl: string;
    githubUrl: string;
    image: string;
  };
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      className="group relative overflow-hidden rounded-xl bg-gray-900"
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
    >
      {/* Project Image with Overlay */}
      <div className="relative overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <div className="absolute bottom-4 left-4 right-4">
            <motion.div
              className="flex gap-2"
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <button className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition-colors">
                Live Demo
              </button>
              <button className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 transition-colors">
                Code
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <motion.h3
          className="text-xl font-bold mb-2"
          whileHover={{ color: '#00ff88' }}
        >
          {project.title}
        </motion.h3>

        <p className="text-gray-400 mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, i) => (
            <motion.span
              key={tech}
              className="px-3 py-1 bg-gray-800 rounded-full text-sm"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.1, backgroundColor: '#374151' }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
