import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ScheduleBlock, CustomEvent, InteractiveContent } from '../types';
import { generateSchedule, recalculateSchedule } from '../lib/scheduler';

interface InteractiveModal {
  blockId: string;
  content?: InteractiveContent;
}

interface ScheduleState {
  blocks: ScheduleBlock[];
  date: string;
  kidRerollsLeft: number;
  isParentMode: boolean;
  interactiveModal: InteractiveModal | null;
  addEventModal: boolean;

  initDay: () => void;
  toggleLock: (blockId: string) => void;
  deleteBlock: (blockId: string) => void;
  kidReroll: () => void;
  parentReroll: () => void;
  resetRerolls: () => void;
  addCustomBlock: (event: CustomEvent, startTime: string) => void;
  removeCustomBlock: (blockId: string) => void;
  openInteractiveModal: (blockId: string) => void;
  closeInteractiveModal: () => void;
  setInteractiveContent: (blockId: string, content: InteractiveContent) => void;
  toggleParentMode: () => void;
  setAddEventModal: (open: boolean) => void;
}

const today = new Date().toISOString().split('T')[0];

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set, get) => ({
      blocks: [],
      date: today,
      kidRerollsLeft: 2,
      isParentMode: false,
      interactiveModal: null,
      addEventModal: false,

      initDay: () => {
        const { blocks, date } = get();
        const currentDate = new Date().toISOString().split('T')[0];
        if (date !== currentDate || blocks.length === 0) {
          const newBlocks = generateSchedule(currentDate);
          set({ blocks: newBlocks, date: currentDate, kidRerollsLeft: 2 });
        }
      },

      toggleLock: (blockId) => {
        set(state => ({
          blocks: state.blocks.map(b =>
            b.id === blockId ? { ...b, isLocked: !b.isLocked } : b
          ),
        }));
      },

      deleteBlock: (blockId) => {
        set(state => {
          const remaining = state.blocks.filter(b => b.id !== blockId);
          return { blocks: recalculateSchedule(remaining) };
        });
      },

      kidReroll: () => {
        const { kidRerollsLeft, blocks } = get();
        if (kidRerollsLeft <= 0) return;
        const newBlocks = recalculateSchedule(blocks);
        set({ blocks: newBlocks, kidRerollsLeft: kidRerollsLeft - 1 });
      },

      parentReroll: () => {
        const { blocks } = get();
        const newBlocks = recalculateSchedule(blocks);
        set({ blocks: newBlocks });
      },

      resetRerolls: () => {
        set({ kidRerollsLeft: 2 });
      },

      addCustomBlock: (event, startTime) => {
        const newBlock: ScheduleBlock = {
          id: Math.random().toString(36).slice(2, 10),
          activity: event,
          startTime,
          durationMinutes: event.durationMinutes,
          isLocked: true,
          isCustom: true,
          isMeal: false,
        };
        set(state => {
          const withNew = [...state.blocks, newBlock];
          return { blocks: recalculateSchedule(withNew) };
        });
      },

      removeCustomBlock: (blockId) => {
        set(state => {
          const remaining = state.blocks.filter(b => b.id !== blockId);
          return { blocks: recalculateSchedule(remaining) };
        });
      },

      openInteractiveModal: (blockId) => {
        const block = get().blocks.find(b => b.id === blockId);
        set({
          interactiveModal: {
            blockId,
            content: block?.interactiveContent,
          },
        });
      },

      closeInteractiveModal: () => {
        set({ interactiveModal: null });
      },

      setInteractiveContent: (blockId, content) => {
        set(state => ({
          blocks: state.blocks.map(b =>
            b.id === blockId ? { ...b, interactiveContent: content } : b
          ),
          interactiveModal: state.interactiveModal?.blockId === blockId
            ? { ...state.interactiveModal, content }
            : state.interactiveModal,
        }));
      },

      toggleParentMode: () => {
        set(state => ({ isParentMode: !state.isParentMode }));
      },

      setAddEventModal: (open) => {
        set({ addEventModal: open });
      },
    }),
    {
      name: `summer-scheduler-${today}`,
      partialize: (state) => ({
        blocks: state.blocks,
        date: state.date,
        kidRerollsLeft: state.kidRerollsLeft,
      }),
    }
  )
);
