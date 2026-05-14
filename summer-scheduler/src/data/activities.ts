import type { Activity } from '../types';

export const activities: Activity[] = [
  // Active/Outdoor
  { id: 'bike-riding', name: 'Bike Riding', category: 'active', defaultDurationMinutes: 45, isInteractive: false, icon: '🚲' },
  { id: 'water-play', name: 'Water Play', category: 'active', defaultDurationMinutes: 45, isInteractive: false, icon: '💦' },
  { id: 'trampoline', name: 'Trampoline Time', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🏃' },
  { id: 'scavenger-hunt', name: 'Scavenger Hunt', category: 'active', defaultDurationMinutes: 45, isInteractive: false, icon: '🔍' },
  { id: 'basketball-catch', name: 'Basketball/Catch', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🏀' },
  { id: 'sidewalk-chalk', name: 'Sidewalk Chalk', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🖍️' },
  { id: 'nature-walk', name: 'Nature Walk', category: 'active', defaultDurationMinutes: 45, isInteractive: false, icon: '🌳' },
  { id: 'swimming', name: 'Swimming', category: 'active', defaultDurationMinutes: 60, isInteractive: false, icon: '🏊' },
  { id: 'tag-outdoor', name: 'Tag/Outdoor Games', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🏃' },
  { id: 'obstacle-course', name: 'Obstacle Course', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🏁' },
  { id: 'bubbles', name: 'Bubbles', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🫧' },
  { id: 'gardening', name: 'Gardening/Digging', category: 'active', defaultDurationMinutes: 30, isInteractive: false, icon: '🌱' },

  // Creative
  { id: 'arts-crafts', name: 'Arts & Crafts', category: 'creative', defaultDurationMinutes: 45, isInteractive: true, interactiveType: 'craft', icon: '🎨' },
  { id: 'drawing-coloring', name: 'Drawing/Coloring', category: 'creative', defaultDurationMinutes: 30, isInteractive: false, icon: '✏️' },
  { id: 'lego-building', name: 'LEGO/Building Blocks', category: 'creative', defaultDurationMinutes: 45, isInteractive: false, icon: '🧱' },
  { id: 'play-doh', name: 'Play-Doh/Clay', category: 'creative', defaultDurationMinutes: 30, isInteractive: false, icon: '🫧' },
  { id: 'painting', name: 'Painting', category: 'creative', defaultDurationMinutes: 45, isInteractive: false, icon: '🖌️' },
  { id: 'music-time', name: 'Music Time', category: 'creative', defaultDurationMinutes: 30, isInteractive: false, icon: '🎵' },
  { id: 'dress-up', name: 'Dress-Up/Imaginative Play', category: 'creative', defaultDurationMinutes: 30, isInteractive: false, icon: '👗' },
  { id: 'fort-building', name: 'Fort Building', category: 'creative', defaultDurationMinutes: 45, isInteractive: false, icon: '🏠' },
  { id: 'collage-sticker', name: 'Collage/Sticker Art', category: 'creative', defaultDurationMinutes: 30, isInteractive: false, icon: '⭐' },
  { id: 'puppet-show', name: 'Puppet Show', category: 'creative', defaultDurationMinutes: 30, isInteractive: false, icon: '🎭' },

  // Learning/Science
  { id: 'science-experiment', name: 'Science Experiment', category: 'learning', defaultDurationMinutes: 45, isInteractive: true, interactiveType: 'science', icon: '🔬' },
  { id: 'puzzle-time', name: 'Puzzle Time', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '🧩' },
  { id: 'educational-apps', name: 'Educational Apps/Games', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '📱' },
  { id: 'board-games', name: 'Board Games/Card Games', category: 'learning', defaultDurationMinutes: 45, isInteractive: false, icon: '🎲' },
  { id: 'math-games', name: 'Counting/Math Games', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '🔢' },
  { id: 'writing-practice', name: 'Letter/Writing Practice', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '✍️' },
  { id: 'nature-journaling', name: 'Nature Observation/Journaling', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '📓' },
  { id: 'coding-game', name: 'Simple Coding Game', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '💻' },
  { id: 'geography', name: 'Map/Geography Exploration', category: 'learning', defaultDurationMinutes: 30, isInteractive: false, icon: '🗺️' },
  { id: 'building-challenge', name: 'Building Challenge', category: 'learning', defaultDurationMinutes: 45, isInteractive: false, icon: '🏗️' },

  // Life Skills
  { id: 'chores', name: 'Age-Appropriate Chores', category: 'life-skills', defaultDurationMinutes: 30, isInteractive: false, icon: '🧹' },
  { id: 'cooking-baking', name: 'Cooking/Baking Together', category: 'life-skills', defaultDurationMinutes: 60, isInteractive: true, interactiveType: 'recipe', icon: '👩‍🍳' },
  { id: 'helping-meals', name: 'Helping with Meals', category: 'life-skills', defaultDurationMinutes: 30, isInteractive: false, icon: '🍽️' },
  { id: 'organizing-room', name: 'Organizing Their Room', category: 'life-skills', defaultDurationMinutes: 30, isInteractive: false, icon: '📦' },
  { id: 'folding-laundry', name: 'Folding Laundry', category: 'life-skills', defaultDurationMinutes: 30, isInteractive: false, icon: '👕' },
  { id: 'watering-plants', name: 'Watering Plants', category: 'life-skills', defaultDurationMinutes: 15, isInteractive: false, icon: '🪴' },
  { id: 'pet-care', name: 'Pet Care', category: 'life-skills', defaultDurationMinutes: 15, isInteractive: false, icon: '🐾' },
  { id: 'making-bed', name: 'Making Their Bed', category: 'life-skills', defaultDurationMinutes: 15, isInteractive: false, icon: '🛏️' },

  // Quiet/Chill
  { id: 'reading-time', name: 'Reading Time', category: 'quiet', defaultDurationMinutes: 30, isInteractive: false, icon: '📚' },
  { id: 'quiet-time', name: 'Quiet Time', category: 'quiet', defaultDurationMinutes: 40, isInteractive: false, icon: '😌' },
  { id: 'audiobook', name: 'Audiobook/Podcast', category: 'quiet', defaultDurationMinutes: 30, isInteractive: false, icon: '🎧' },
  { id: 'journaling', name: 'Journaling/Diary', category: 'quiet', defaultDurationMinutes: 30, isInteractive: false, icon: '📔' },
  { id: 'meditation', name: 'Meditation/Breathing', category: 'quiet', defaultDurationMinutes: 15, isInteractive: false, icon: '🧘' },
  { id: 'coloring-calm', name: 'Coloring (Calm)', category: 'quiet', defaultDurationMinutes: 30, isInteractive: false, icon: '🖍️' },

  // Screen Time
  { id: 'tv-time', name: 'TV Time', category: 'screen', defaultDurationMinutes: 60, isInteractive: false, icon: '📺' },
  { id: 'video-game', name: 'Video Game Time', category: 'screen', defaultDurationMinutes: 30, isInteractive: false, icon: '🎮' },
];

export const activitiesByCategory = {
  active: activities.filter(a => a.category === 'active'),
  creative: activities.filter(a => a.category === 'creative'),
  learning: activities.filter(a => a.category === 'learning'),
  'life-skills': activities.filter(a => a.category === 'life-skills'),
  quiet: activities.filter(a => a.category === 'quiet'),
  screen: activities.filter(a => a.category === 'screen'),
};
