export type Category = 'active' | 'creative' | 'learning' | 'life-skills' | 'quiet' | 'screen' | 'meal' | 'custom';

export interface Activity {
  id: string;
  name: string;
  category: Category;
  defaultDurationMinutes: number;
  isInteractive: boolean;
  interactiveType?: 'science' | 'craft' | 'recipe';
  icon: string;
  notes?: string;
}

export interface CustomEvent {
  name: string;
  icon: string;
  durationMinutes: number;
}

export interface InteractiveContent {
  title: string;
  materialsOrIngredients: string[];
  steps: string[];
  estimatedTime: string;
  sourceUrl: string;
  ageSuitability?: string;
}

export interface ScheduleBlock {
  id: string;
  activity: Activity | CustomEvent;
  startTime: string; // "HH:MM"
  durationMinutes: number;
  isLocked: boolean;
  isCustom: boolean;
  isMeal: boolean;
  interactiveContent?: InteractiveContent;
}
