// components/sections/Hero/Hero.tsx
import { motion, useScroll, useTransform } from 'framer-motion';
// import { useEffect, useState } from 'react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -100]);
  // const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const codeSnippets = [
    "const developer = 'Tarun Ahirwar';",
    "const experience = '3.5+ years';",
    "const passion = 'Frontend Excellence';",
  ];

  return (
    <motion.section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ y }}
    >
      {/* Animated Background Particles */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 80%, #120078 0%, transparent 50%)',
            'radial-gradient(circle at 80% 20%, #000078 0%, transparent 50%)',
            'radial-gradient(circle at 40% 40%, #120078 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl font-bold mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              animate={{ color: ['#fff', '#00ff88', '#fff'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Tarun Ahirwar
            </motion.span>
          </motion.h1>

          <motion.p
            className="text-2xl text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Senior Frontend Developer
          </motion.p>
        </motion.div>

        {/* Floating Code Snippets */}
        {codeSnippets.map((snippet, index) => (
          <motion.div
            key={index}
            className="absolute font-mono text-sm text-green-400"
            initial={{ opacity: 0, x: -100 }}
            animate={{
              opacity: [0, 1, 0],
              x: [-100, window.innerWidth + 100],
              y: Math.random() * 400 + 100,
            }}
            transition={{
              duration: 8,
              delay: index * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {snippet}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Hero;
