import type { Activity, ScheduleBlock } from '../types';
import { activities } from '../data/activities';

// Convert "HH:MM" to minutes from midnight
function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

// Convert minutes from midnight to "HH:MM"
function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function makeId(): string {
  return Math.random().toString(36).slice(2, 10);
}

interface FixedBlock {
  startTime: string;
  name: string;
  icon: string;
  durationMinutes: number;
  isMeal: boolean;
  category: 'meal' | 'quiet';
}

const FIXED_BLOCKS: FixedBlock[] = [
  { startTime: '06:00', name: 'Wake Up / Free Play', icon: '☀️', durationMinutes: 30, isMeal: false, category: 'quiet' },
  { startTime: '06:30', name: 'Breakfast', icon: '🍳', durationMinutes: 30, isMeal: true, category: 'meal' },
  { startTime: '09:45', name: 'Snack', icon: '🍎', durationMinutes: 15, isMeal: true, category: 'meal' },
  { startTime: '12:00', name: 'Lunch', icon: '🥪', durationMinutes: 30, isMeal: true, category: 'meal' },
  { startTime: '15:25', name: 'Snack', icon: '🍿', durationMinutes: 15, isMeal: true, category: 'meal' },
  { startTime: '18:00', name: 'Dinner', icon: '🍽️', durationMinutes: 30, isMeal: true, category: 'meal' },
  { startTime: '19:50', name: 'Quiet/Reading Time', icon: '📚', durationMinutes: 40, isMeal: false, category: 'quiet' },
];

const DAY_END_MINUTES = 20 * 60 + 30; // 8:30 PM

const FILLABLE_CATEGORIES: Array<Activity['category']> = [
  'active', 'creative', 'learning', 'life-skills', 'quiet', 'screen',
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickActivity(
  pool: Activity[],
  lastCategory: string | null,
  usedIds: Set<string>,
  screenMinutesUsed: number,
  preferredCategories?: Activity['category'][],
): Activity | null {
  let candidates = pool.filter(a => {
    if (usedIds.has(a.id)) return false;
    if (a.category === lastCategory) return false;
    if (a.category === 'screen' && screenMinutesUsed >= 60) return false;
    return true;
  });

  if (preferredCategories && preferredCategories.length > 0) {
    const preferred = candidates.filter(a => preferredCategories.includes(a.category));
    if (preferred.length > 0) candidates = preferred;
  }

  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function generateSchedule(date: string, customBlocks: ScheduleBlock[] = [], lockedBlocks: ScheduleBlock[] = []): ScheduleBlock[] {
  const blocks: ScheduleBlock[] = [];

  // Place fixed blocks
  for (const fb of FIXED_BLOCKS) {
    blocks.push({
      id: makeId(),
      activity: { name: fb.name, icon: fb.icon, durationMinutes: fb.durationMinutes },
      startTime: fb.startTime,
      durationMinutes: fb.durationMinutes,
      isLocked: true,
      isCustom: false,
      isMeal: fb.isMeal,
    });
  }

  // Add any custom/locked blocks from caller
  for (const cb of [...customBlocks, ...lockedBlocks]) {
    blocks.push({ ...cb, id: cb.id || makeId() });
  }

  // Sort all placed blocks
  blocks.sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  // Find free slots
  const freeSlots: Array<{ start: number; end: number }> = [];
  let cursor = timeToMinutes('06:00');

  for (const block of blocks) {
    const blockStart = timeToMinutes(block.startTime);
    if (blockStart > cursor) {
      freeSlots.push({ start: cursor, end: blockStart });
    }
    cursor = blockStart + block.durationMinutes;
  }
  if (cursor < DAY_END_MINUTES) {
    freeSlots.push({ start: cursor, end: DAY_END_MINUTES });
  }

  // Build activity pool
  const usedIds = new Set<string>();
  const shuffledActivities = shuffle(activities.filter(a => FILLABLE_CATEGORIES.includes(a.category)));
  let screenMinutesUsed = 0;
  const categoriesCovered = new Set<string>();
  const fillBlocks: ScheduleBlock[] = [];

  // Track what categories still need coverage
  const mustCover = new Set(['active', 'creative', 'learning', 'life-skills', 'quiet', 'screen']);

  for (const slot of freeSlots) {
    const slotMinutes = slot.end - slot.start;
    if (slotMinutes < 15) continue;

    let cursor = slot.start;
    let lastCategory: string | null = null;

    while (cursor < slot.end) {
      const remaining = slot.end - cursor;
      if (remaining < 15) break;

      // Determine time of day preference
      const isAfternoon = cursor >= timeToMinutes('12:00');
      const preferCategories: Activity['category'][] = isAfternoon
        ? ['quiet', 'creative', 'learning', 'life-skills', 'screen']
        : ['active', 'creative', 'learning', 'life-skills'];

      // First prioritize uncovered categories
      const uncoveredPreferred = preferCategories.filter(c => mustCover.has(c) && !categoriesCovered.has(c)) as Activity['category'][];
      const effectivePrefer = uncoveredPreferred.length > 0 ? uncoveredPreferred : preferCategories;

      const candidates = shuffledActivities.filter(a => {
        if (usedIds.has(a.id)) return false;
        if (a.category === lastCategory) return false;
        if (a.category === 'screen' && screenMinutesUsed >= 60) return false;
        if (a.defaultDurationMinutes > remaining) return false;
        return true;
      });

      const preferredCandidates = candidates.filter(a => effectivePrefer.includes(a.category));
      const pool = preferredCandidates.length > 0 ? preferredCandidates : candidates;

      if (pool.length === 0) {
        // Add free play buffer for the remaining time
        if (remaining >= 15) {
          fillBlocks.push({
            id: makeId(),
            activity: { name: 'Free Play', icon: '🌟', durationMinutes: remaining },
            startTime: minutesToTime(cursor),
            durationMinutes: remaining,
            isLocked: false,
            isCustom: false,
            isMeal: false,
          });
        }
        break;
      }

      const activity = pool[Math.floor(Math.random() * pool.length)];
      const duration = Math.min(activity.defaultDurationMinutes, remaining);

      usedIds.add(activity.id);
      if (activity.category === 'screen') screenMinutesUsed += duration;
      categoriesCovered.add(activity.category);
      mustCover.delete(activity.category);

      fillBlocks.push({
        id: makeId(),
        activity,
        startTime: minutesToTime(cursor),
        durationMinutes: duration,
        isLocked: false,
        isCustom: false,
        isMeal: false,
      });

      lastCategory = activity.category;
      cursor += duration;
    }
  }

  const allBlocks = [...blocks, ...fillBlocks];
  allBlocks.sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));
  return allBlocks;
}

export function recalculateSchedule(existingBlocks: ScheduleBlock[]): ScheduleBlock[] {
  const keepBlocks = existingBlocks.filter(b => b.isLocked || b.isCustom || b.isMeal);
  const customBlocks = keepBlocks.filter(b => b.isCustom);
  const lockedBlocks = keepBlocks.filter(b => !b.isCustom);

  return generateSchedule(new Date().toISOString().split('T')[0], customBlocks, lockedBlocks);
}
