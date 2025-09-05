import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Star, Sparkles } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import teacherImage1 from 'figma:asset/ac8e31aeb4f33c78ead3a62d8f497f9cee4275e4.png';
import teacherImage2 from 'figma:asset/1f6997c56fa170a1b221c54e566f4b6d26154778.png';
import teacherImage3 from 'figma:asset/1191323f98a194b90f3a771f696b0d84923c058a.png';
import { FloatingParticles } from './components/FloatingParticles';
import { FloatingBalloons } from './components/FloatingBalloons';
import { TeacherPhotos } from './components/TeacherPhotos';
import { WishesCard } from './components/WishesCard';

export default function App() {
  const [showMessage, setShowMessage] = useState(false);
  const [confettiVisible, setConfettiVisible] = useState(false);

  const handleCelebrate = () => {
    setShowMessage(true);
    setConfettiVisible(true);
    setTimeout(() => setConfettiVisible(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 relative overflow-hidden">
      {/* Background decorative elements */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1642544209425-cd4ed00af3e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGNvbmZldHRpJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzU3MDE0MDA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      />
      
      <FloatingParticles />
      <FloatingBalloons />
      
      {confettiVisible && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(60)].map((_, i) => {
            const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
            const shapes = ['circle', 'balloon', 'star'];
            const shape = shapes[i % shapes.length];
            
            return (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: '-20px',
                }}
                animate={{
                  y: [0, window.innerHeight + 50],
                  x: [0, (Math.random() - 0.5) * 100],
                  rotate: [0, 360],
                  opacity: [1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: i * 0.05,
                  ease: "easeOut",
                }}
              >
                {shape === 'circle' && (
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors[i % colors.length] }}
                  />
                )}
                {shape === 'balloon' && (
                  <div className="flex flex-col items-center">
                    <div
                      className="w-4 h-5 rounded-full"
                      style={{ backgroundColor: colors[i % colors.length] }}
                    />
                    <div className="w-0.5 h-3 bg-gray-400" />
                  </div>
                )}
                {shape === 'star' && (
                  <div
                    className="text-lg"
                    style={{ color: colors[i % colors.length] }}
                  >
                    ⭐
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      <div className="container mx-auto px-4 py-8 relative z-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <motion.h1
            className="text-6xl md:text-8xl mb-4 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            Happy Teacher's Day!
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Celebrating an Amazing Teacher Who Inspires, Motivates, and Makes Learning a Joyful Journey
          </motion.p>
        </motion.div>

        {/* Teacher Photos Section */}
        <TeacherPhotos 
          images={[teacherImage1, teacherImage2, teacherImage3]}
        />

        {/* Wishes and Messages */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          <WishesCard
            icon={<Heart className="w-8 h-8 text-red-500" />}
            title="Thank You"
            message="For making learning an adventure and inspiring us to reach for the stars. Your dedication doesn't go unnoticed!"
            bgColor="bg-gradient-to-br from-red-100 to-pink-100"
          />
          
          <WishesCard
            icon={<Star className="w-8 h-8 text-yellow-500" />}
            title="You're Amazing"
            message="Your passion for teaching and caring for students makes you truly special. You light up every classroom!"
            bgColor="bg-gradient-to-br from-yellow-100 to-orange-100"
          />
          
          <WishesCard
            icon={<Sparkles className="w-8 h-8 text-purple-500" />}
            title="Best Wishes"
            message="May this Teacher's Day bring you joy, happiness, and the recognition you truly deserve. You're the best!"
            bgColor="bg-gradient-to-br from-purple-100 to-blue-100"
          />
        </motion.div>

        {/* Interactive Celebration Button */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <Button
            onClick={handleCelebrate}
            className="px-8 py-4 text-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            🎉 Click to Celebrate! 🎉
          </Button>
        </motion.div>

        {/* Special Message */}
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="text-center"
          >
            <Card className="p-8 bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-yellow-300 shadow-2xl">
              <motion.h2
                className="text-4xl mb-4 text-yellow-800"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                🌟 You Are Truly Special! 🌟
              </motion.h2>
              <p className="text-xl text-yellow-700 leading-relaxed">
                Thank you for being an incredible teacher, mentor, and friend. 
                Your impact on our lives is immeasurable, and we are grateful 
                for every lesson, every smile, and every moment of inspiration you've given us!
              </p>
            </Card>
          </motion.div>
        )}

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mt-16 text-center"
        >
          <blockquote className="text-2xl md:text-3xl italic text-gray-600 max-w-4xl mx-auto leading-relaxed">
            "A teacher affects eternity; they can never tell where their influence stops."
            <footer className="mt-4 text-lg text-gray-500">— Tulanka debnath</footer>
          </blockquote>
        </motion.div>
      </div>
    </div>
  );
}