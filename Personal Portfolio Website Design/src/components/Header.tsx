import { Settings, PlusSquare, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  username: string;
  isLiked: boolean;
  onLikeToggle: () => void;
}

export function Header({ username, isLiked, onLikeToggle }: HeaderProps) {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-pink-200 px-4 py-3 shadow-sm"
    >
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
            </svg>
          </motion.div>
          <h1 className="tracking-tight">{username}</h1>
        </div>
        <div className="flex items-center gap-5">
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="hover:opacity-60 transition-opacity"
          >
            <PlusSquare size={24} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={onLikeToggle}
            className="transition-all"
            animate={{ scale: isLiked ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <Heart 
              size={24} 
              fill={isLiked ? '#ef4444' : 'none'}
              stroke={isLiked ? '#ef4444' : 'currentColor'}
              className={isLiked ? 'text-red-500' : ''}
            />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="hover:opacity-60 transition-opacity"
          >
            <Settings size={24} />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
