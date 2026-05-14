import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScheduleStore } from '../store/scheduleStore';

interface Props {
  onShuffle: () => void;
}

export default function ShuffleButton({ onShuffle }: Props) {
  const kidRerollsLeft = useScheduleStore(s => s.kidRerollsLeft);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleClick = () => {
    if (kidRerollsLeft <= 0 || isSpinning) return;
    setIsSpinning(true);
    // Let parent know to animate, then call reroll after animation
    onShuffle();
    setTimeout(() => setIsSpinning(false), 2500);
  };

  const disabled = kidRerollsLeft <= 0;

  return (
    <div className="flex flex-col items-center gap-2 py-3">
      {/* Dice counter */}
      <div className="flex gap-2 text-3xl">
        {[0, 1].map(i => (
          <motion.span
            key={i}
            animate={isSpinning && i < kidRerollsLeft - 1 ? { rotate: [0, 360] } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={i < kidRerollsLeft ? 'opacity-100' : 'opacity-30 grayscale'}
          >
            🎲
          </motion.span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {disabled ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 text-sm font-medium text-center px-4"
          >
            All out of shuffles for today!
          </motion.p>
        ) : (
          <motion.button
            key="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleClick}
            disabled={isSpinning}
            className="flex items-center gap-2 px-8 py-4 rounded-3xl text-white font-bold text-xl shadow-lg touch-manipulation select-none"
            style={{
              background: isSpinning
                ? 'linear-gradient(135deg, #a0aec0, #718096)'
                : 'linear-gradient(135deg, #f093fb, #f5576c)',
            }}
          >
            <motion.span
              animate={isSpinning ? { rotate: 360 } : { rotate: 0 }}
              transition={isSpinning ? { duration: 0.4, repeat: 5, ease: 'linear' } : {}}
              className="text-2xl"
            >
              🎲
            </motion.span>
            {isSpinning ? 'Shuffling…' : 'Shuffle My Day!'}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
