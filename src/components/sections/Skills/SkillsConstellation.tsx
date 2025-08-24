// components/sections/Skills/SkillsConstellation.tsx
import { motion } from 'framer-motion';
import { useState } from 'react';

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools';
  x: number;
  y: number;
}

export const SkillsConstellation = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skills: Skill[] = [
    { name: 'React', level: 95, category: 'frontend', x: 200, y: 150 },
    { name: 'TypeScript', level: 90, category: 'frontend', x: 400, y: 100 },
    { name: 'Node.js', level: 75, category: 'backend', x: 150, y: 300 },
    // ... more skills
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Technical Constellation
        </motion.h2>

        <div className="relative h-96 overflow-hidden rounded-lg bg-gray-900">
          <svg className="absolute inset-0 w-full h-full">
            {/* Connection Lines */}
            {skills.map((skill, index) =>
              skills
                .slice(index + 1)
                .map((otherSkill, otherIndex) => (
                  <motion.line
                    key={`${index}-${otherIndex}`}
                    x1={skill.x}
                    y1={skill.y}
                    x2={otherSkill.x}
                    y2={otherSkill.y}
                    stroke="rgba(59, 130, 246, 0.3)"
                    strokeWidth={hoveredSkill === skill.name ? 2 : 1}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, delay: index * 0.1 }}
                  />
                ))
            )}
          </svg>

          {/* Skill Nodes */}
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="absolute cursor-pointer"
              style={{ left: skill.x, top: skill.y }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.3 }}
              onHoverStart={() => setHoveredSkill(skill.name)}
              onHoverEnd={() => setHoveredSkill(null)}
            >
              <div
                className={`w-4 h-4 rounded-full ${
                  skill.category === 'frontend'
                    ? 'bg-blue-500'
                    : skill.category === 'backend'
                    ? 'bg-green-500'
                    : 'bg-purple-500'
                }`}
              />

              <motion.div
                className="absolute -top-8 -left-8 bg-black px-2 py-1 rounded text-xs whitespace-nowrap"
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: hoveredSkill === skill.name ? 1 : 0,
                  y: hoveredSkill === skill.name ? 0 : 10,
                }}
              >
                {skill.name} - {skill.level}%
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
