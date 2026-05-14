import { motion } from 'framer-motion';
import type { ScheduleBlock as ScheduleBlockType } from '../types';
import type { Activity } from '../types';

const CATEGORY_COLORS: Record<string, string> = {
  active: 'bg-green-100 border-green-400',
  creative: 'bg-purple-100 border-purple-400',
  learning: 'bg-blue-100 border-blue-400',
  'life-skills': 'bg-orange-100 border-orange-400',
  quiet: 'bg-indigo-100 border-indigo-400',
  screen: 'bg-red-100 border-red-400',
  meal: 'bg-yellow-100 border-yellow-400',
  custom: 'bg-gray-100 border-gray-400',
};

const LOCKED_COLORS: Record<string, string> = {
  active: 'bg-green-200 border-green-500',
  creative: 'bg-purple-200 border-purple-500',
  learning: 'bg-blue-200 border-blue-500',
  'life-skills': 'bg-orange-200 border-orange-500',
  quiet: 'bg-indigo-200 border-indigo-500',
  screen: 'bg-red-200 border-red-500',
  meal: 'bg-yellow-200 border-yellow-500',
  custom: 'bg-gray-200 border-gray-500',
};

function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function isActivity(activity: ScheduleBlockType['activity']): activity is Activity {
  return 'category' in activity;
}

interface Props {
  block: ScheduleBlockType;
  isParentMode: boolean;
  isAnimating?: boolean;
  animationDelay?: number;
  onToggleLock: () => void;
  onDelete: () => void;
  onOpenInteractive: () => void;
}

export default function ScheduleBlock({
  block,
  isParentMode,
  isAnimating = false,
  animationDelay = 0,
  onToggleLock,
  onDelete,
  onOpenInteractive,
}: Props) {
  const activity = block.activity;
  const category = isActivity(activity) ? activity.category : block.isMeal ? 'meal' : 'custom';
  const colorClass = block.isLocked
    ? (LOCKED_COLORS[category] ?? LOCKED_COLORS.custom)
    : (CATEGORY_COLORS[category] ?? CATEGORY_COLORS.custom);
  const borderStyle = block.isLocked ? 'border-2' : 'border';
  const isInteractive = isActivity(activity) && activity.isInteractive;

  return (
    <motion.div
      initial={isAnimating ? { rotateX: -90, opacity: 0 } : false}
      animate={{ rotateX: 0, opacity: 1 }}
      transition={{ delay: animationDelay, duration: 0.35, type: 'spring', stiffness: 200 }}
      className={`relative rounded-2xl p-4 mb-2 ${colorClass} ${borderStyle} shadow-sm`}
    >
      {/* Lock button — always visible top-right */}
      <button
        onClick={onToggleLock}
        className="absolute top-2 right-2 text-xl leading-none p-1 rounded-lg hover:bg-black/10 transition-colors touch-manipulation"
        aria-label={block.isLocked ? 'Unlock block' : 'Lock block'}
      >
        {block.isLocked ? '🔒' : '🔓'}
      </button>

      {/* Delete button — parent mode only */}
      {isParentMode && !block.isMeal && (
        <button
          onClick={onDelete}
          className="absolute top-2 right-10 text-base leading-none p-1 rounded-lg text-gray-500 hover:bg-black/10 hover:text-red-600 transition-colors touch-manipulation"
          aria-label="Delete block"
        >
          ✕
        </button>
      )}

      <div className="flex items-center gap-3 pr-10">
        {/* Icon */}
        <span
          className={`text-3xl flex-shrink-0 ${isInteractive ? 'cursor-pointer' : ''}`}
          onClick={isInteractive ? onOpenInteractive : undefined}
          role={isInteractive ? 'button' : undefined}
          aria-label={isInteractive ? 'Open activity details' : undefined}
        >
          {activity.icon}
        </span>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <p className="font-bold text-gray-900 text-lg leading-tight truncate">
              {activity.name}
            </p>
            {isInteractive && (
              <button
                onClick={onOpenInteractive}
                className="text-yellow-500 text-lg flex-shrink-0 leading-none touch-manipulation"
                aria-label="Open interactive activity"
              >
                ⚡
              </button>
            )}
          </div>
          <p className="text-gray-600 text-sm">
            {formatTime(block.startTime)} · {formatDuration(block.durationMinutes)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
