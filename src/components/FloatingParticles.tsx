import { motion } from 'motion/react';
import { Heart, Star, Sparkles, BookOpen } from 'lucide-react';

export function FloatingParticles() {
  const particles = [
    { icon: Heart, color: 'text-red-400' },
    { icon: Star, color: 'text-yellow-400' },
    { icon: Sparkles, color: 'text-purple-400' },
    { icon: BookOpen, color: 'text-blue-400' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(20)].map((_, i) => {
        const ParticleIcon = particles[i % particles.length].icon;
        const colorClass = particles[i % particles.length].color;
        
        return (
          <motion.div
            key={i}
            className={`absolute ${colorClass} opacity-30`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          >
            <ParticleIcon className="w-6 h-6" />
          </motion.div>
        );
      })}
    </div>
  );
}