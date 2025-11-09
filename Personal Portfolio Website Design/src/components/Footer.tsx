import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="pb-20 pt-8 px-4"
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 inline-block shadow-sm border border-pink-200">
          <p className="text-sm text-gray-600">
            © 2025 Meghana HJ. Designed with{' '}
            <motion.span
              className="inline-block"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
            >
              <Heart size={14} fill="#ec4899" stroke="#ec4899" className="inline text-pink-500" />
            </motion.span>{' '}
            and lots of pink!
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
