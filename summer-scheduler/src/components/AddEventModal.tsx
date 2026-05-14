import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScheduleStore } from '../store/scheduleStore';

const EMOJI_OPTIONS = [
  '⭐', '🎉', '🏆', '🎯', '🎪', '🌈', '🦄', '🐶', '🐱', '🦁',
  '🚀', '🌟', '🎸', '🎨', '📚', '🏊', '🚴', '🎭', '🌺', '🍕',
  '🎠', '🏄', '🤸', '🧸', '🎮', '🌍', '🔭', '🎻', '🥁', '🧩',
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddEventModal({ open, onClose }: Props) {
  const addCustomBlock = useScheduleStore(s => s.addCustomBlock);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('⭐');
  const [startTime, setStartTime] = useState('10:00');
  const [durationMinutes, setDurationMinutes] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCustomBlock({ name: name.trim(), icon, durationMinutes }, startTime);
    setName('');
    setIcon('⭐');
    setStartTime('10:00');
    setDurationMinutes(30);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4"
          onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-2xl font-bold text-gray-900">Add Event</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none p-1 touch-manipulation"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Event name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Event Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Piano lesson"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-purple-400"
                  required
                  autoFocus
                />
              </div>

              {/* Icon picker */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Icon <span className="text-2xl">{icon}</span>
                </label>
                <div className="grid grid-cols-10 gap-1">
                  {EMOJI_OPTIONS.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setIcon(emoji)}
                      className={`text-xl p-1 rounded-lg transition-colors touch-manipulation ${
                        icon === emoji ? 'bg-purple-100 ring-2 ring-purple-400' : 'hover:bg-gray-100'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Start time */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={e => setStartTime(e.target.value)}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-purple-400"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Duration: {durationMinutes} minutes
                </label>
                <input
                  type="range"
                  min={15}
                  max={120}
                  step={15}
                  value={durationMinutes}
                  onChange={e => setDurationMinutes(Number(e.target.value))}
                  className="w-full accent-purple-500"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>15m</span>
                  <span>1h</span>
                  <span>2h</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 rounded-2xl text-lg transition-colors touch-manipulation"
              >
                Add to Schedule
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
