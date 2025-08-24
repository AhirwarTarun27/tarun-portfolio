// components/animations/TextReveal.tsx
import { motion } from 'framer-motion';

export const TextReveal = ({ children }: { children: string }) => {
  const words = children.split(' ');

  return (
    <motion.div className="overflow-hidden">
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2"
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            ease: 'easeOut',
          }}
          viewport={{ once: true }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};
