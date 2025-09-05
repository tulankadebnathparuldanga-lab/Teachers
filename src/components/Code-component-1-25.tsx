import { motion } from 'motion/react';
import { Card } from './ui/card';

interface TeacherPhotosProps {
  images: string[];
}

export function TeacherPhotos({ images }: TeacherPhotosProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 1 }}
      className="mb-16"
    >
      <h2 className="text-4xl text-center mb-8 text-gray-700">
        Celebrating Our Amazing Teacher
      </h2>
      
      <div className="flex flex-wrap justify-center gap-8 items-center">
        {images.map((image, index) => (
          <motion.div
            key={index}
            className="relative"
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              delay: 1 + index * 0.3, 
              duration: 0.8,
              type: "spring",
              bounce: 0.4 
            }}
            whileHover={{ 
              scale: 1.05, 
              rotate: 2,
              transition: { duration: 0.3 }
            }}
          >
            <Card className="p-2 bg-white shadow-xl transform hover:shadow-2xl transition-all duration-300">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={image}
                  alt={`Teacher photo ${index + 1}`}
                  className="w-64 h-64 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
              </div>
            </Card>
            
            {/* Decorative elements around photos */}
            <motion.div
              className="absolute -top-3 -right-3 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-lg"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5,
              }}
            >
              ⭐
            </motion.div>
            
            <motion.div
              className="absolute -bottom-3 -left-3 w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white shadow-lg"
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.3,
              }}
            >
              ❤️
            </motion.div>
          </motion.div>
        ))}
      </div>
      
      <motion.p
        className="text-center mt-8 text-lg text-gray-600 max-w-2xl mx-auto italic"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        "These moments capture the joy, dedication, and wonderful spirit that makes you such an exceptional teacher!"
      </motion.p>
    </motion.div>
  );
}