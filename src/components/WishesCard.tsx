import { motion } from 'motion/react';
import { Card, CardContent, CardHeader } from './ui/card';
import { ReactNode } from 'react';

interface WishesCardProps {
  icon: ReactNode;
  title: string;
  message: string;
  bgColor: string;
}

export function WishesCard({ icon, title, message, bgColor }: WishesCardProps) {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.05,
        y: -10,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className={`${bgColor} border-2 border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 h-full cursor-pointer`}>
        <CardHeader className="text-center pb-4">
          <motion.div
            className="flex justify-center mb-3"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            {icon}
          </motion.div>
          <h3 className="text-2xl text-gray-800">{title}</h3>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 text-center leading-relaxed">
            {message}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}