import { motion } from 'motion/react';

export function FloatingBalloons() {
  const balloonColors = [
    'bg-gradient-to-b from-red-400 to-red-600',
    'bg-gradient-to-b from-blue-400 to-blue-600',
    'bg-gradient-to-b from-green-400 to-green-600',
    'bg-gradient-to-b from-yellow-400 to-yellow-600',
    'bg-gradient-to-b from-purple-400 to-purple-600',
    'bg-gradient-to-b from-pink-400 to-pink-600',
    'bg-gradient-to-b from-orange-400 to-orange-600',
    'bg-gradient-to-b from-cyan-400 to-cyan-600',
  ];

  const bubbleColors = [
    'bg-gradient-to-br from-white/40 to-blue-200/30',
    'bg-gradient-to-br from-white/40 to-pink-200/30',
    'bg-gradient-to-br from-white/40 to-purple-200/30',
    'bg-gradient-to-br from-white/40 to-cyan-200/30',
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating Balloons */}
      {[...Array(12)].map((_, i) => {
        const balloonColor = balloonColors[i % balloonColors.length];
        const size = 60 + Math.random() * 40; // Random size between 60-100px
        const startX = Math.random() * 100; // Use percentage
        const sway = 30 + Math.random() * 40; // Side-to-side movement

        return (
          <motion.div
            key={`balloon-${i}`}
            className="absolute"
            style={{
              left: `${startX}%`,
              bottom: '-120px',
            }}
            animate={{
              y: [0, -1400], // Use fixed pixel value instead of window.innerHeight
              x: [0, sway * Math.sin(i), -sway * Math.cos(i), sway * Math.sin(i)],
              rotate: [-2, 2, -2],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: "linear",
            }}
          >
            {/* Balloon */}
            <div className="relative">
              <motion.div
                className={`${balloonColor} rounded-full relative shadow-lg`}
                style={{
                  width: `${size}px`,
                  height: `${size * 1.2}px`,
                }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2 + Math.random(),
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                {/* Balloon highlight */}
                <div 
                  className="absolute top-2 left-2 w-4 h-6 bg-white/30 rounded-full blur-sm"
                />
              </motion.div>
              
              {/* Balloon string */}
              <div 
                className="absolute bottom-0 left-1/2 w-0.5 bg-gray-400"
                style={{
                  height: '80px',
                  transform: 'translateX(-50%)',
                }}
              />
              
              {/* String attachment point */}
              <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-gray-600 rounded-full transform -translate-x-1/2" />
            </div>
          </motion.div>
        );
      })}

      {/* Floating Bubbles */}
      {[...Array(25)].map((_, i) => {
        const bubbleColor = bubbleColors[i % bubbleColors.length];
        const size = 20 + Math.random() * 60; // Random size between 20-80px
        const startX = Math.random() * 100; // Use percentage instead
        const startY = Math.random() * 100; // Use percentage instead

        return (
          <motion.div
            key={`bubble-${i}`}
            className={`absolute rounded-full ${bubbleColor} border border-white/20 shadow-lg backdrop-blur-sm`}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${startX}%`,
              top: `${startY}%`,
            }}
            animate={{
              y: [0, -100, -50, -150],
              x: [0, Math.random() * 50 - 25, Math.random() * 50 - 25, 0],
              scale: [1, 1.1, 0.9, 1],
              opacity: [0.7, 1, 0.8, 0.7],
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          >
            {/* Bubble highlight */}
            <motion.div 
              className="absolute top-1 left-1 w-2 h-2 bg-white/50 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            
            {/* Secondary highlight */}
            <div 
              className="absolute bottom-1 right-1 w-1 h-1 bg-white/30 rounded-full"
            />
          </motion.div>
        );
      })}

      {/* Large decorative bubbles */}
      {[...Array(8)].map((_, i) => {
        const size = 100 + Math.random() * 80; // Large bubbles 100-180px
        const startX = Math.random() * 100; // Use percentage instead
        const startY = Math.random() * 100; // Use percentage instead

        return (
          <motion.div
            key={`large-bubble-${i}`}
            className="absolute rounded-full bg-gradient-to-br from-white/10 to-blue-100/20 border border-white/10 backdrop-blur-sm"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${startX}%`,
              top: `${startY}%`,
            }}
            animate={{
              y: [0, -200, -100, -300],
              x: [0, Math.random() * 100 - 50, Math.random() * 100 - 50, 0],
              scale: [0.8, 1.2, 0.9, 0.8],
              opacity: [0.3, 0.6, 0.4, 0.3],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          >
            {/* Large bubble highlight */}
            <motion.div 
              className="absolute top-4 left-4 w-6 h-6 bg-white/40 rounded-full blur-sm"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse",
              }}
            />
            
            {/* Secondary large highlight */}
            <div 
              className="absolute bottom-6 right-6 w-3 h-3 bg-white/25 rounded-full blur-sm"
            />
          </motion.div>
        );
      })}
    </div>
  );
}