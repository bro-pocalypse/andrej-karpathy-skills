import { useEffect, useRef, useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useScheduleStore } from '../store/scheduleStore';
import ScheduleBlockComponent from './ScheduleBlock';
import type { ScheduleBlock } from '../types';

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

interface SortableBlockProps {
  block: ScheduleBlock;
  isParentMode: boolean;
  isAnimating: boolean;
  animationDelay: number;
  onToggleLock: () => void;
  onDelete: () => void;
  onOpenInteractive: () => void;
}

function SortableBlock({ block, isParentMode, isAnimating, animationDelay, onToggleLock, onDelete, onOpenInteractive }: SortableBlockProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : undefined,
  };

  return (
    <div ref={setNodeRef} style={style} {...(isParentMode ? { ...attributes, ...listeners } : {})}>
      <ScheduleBlockComponent
        block={block}
        isParentMode={isParentMode}
        isAnimating={isAnimating}
        animationDelay={animationDelay}
        onToggleLock={onToggleLock}
        onDelete={onDelete}
        onOpenInteractive={onOpenInteractive}
      />
    </div>
  );
}

interface Props {
  isAnimating: boolean;
  onAddEvent: () => void;
}

export default function Timeline({ isAnimating, onAddEvent }: Props) {
  const blocks = useScheduleStore(s => s.blocks);
  const isParentMode = useScheduleStore(s => s.isParentMode);
  const toggleLock = useScheduleStore(s => s.toggleLock);
  const deleteBlock = useScheduleStore(s => s.deleteBlock);
  const openInteractiveModal = useScheduleStore(s => s.openInteractiveModal);
  const [localBlocks, setLocalBlocks] = useState<ScheduleBlock[]>(blocks);
  const currentTimeRef = useRef<HTMLDivElement>(null);

  // Sync local state with store
  useEffect(() => {
    setLocalBlocks(blocks);
  }, [blocks]);

  // Scroll current time indicator into view on mount
  useEffect(() => {
    currentTimeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = localBlocks.findIndex(b => b.id === active.id);
      const newIndex = localBlocks.findIndex(b => b.id === over.id);
      setLocalBlocks(arrayMove(localBlocks, oldIndex, newIndex));
    }
  };

  // Current time indicator
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const isToday = true; // always show for simplicity

  // Find where to insert the time indicator
  let timeIndicatorIndex = -1;
  for (let i = 0; i < localBlocks.length; i++) {
    const blockStart = timeToMinutes(localBlocks[i].startTime);
    const blockEnd = blockStart + localBlocks[i].durationMinutes;
    if (nowMinutes >= blockStart && nowMinutes < blockEnd) {
      timeIndicatorIndex = i;
      break;
    }
    if (i < localBlocks.length - 1 && nowMinutes < timeToMinutes(localBlocks[i + 1].startTime)) {
      timeIndicatorIndex = i;
      break;
    }
  }

  return (
    <div className="relative pb-24">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={localBlocks.map(b => b.id)} strategy={verticalListSortingStrategy}>
          {localBlocks.map((block, index) => (
            <div key={block.id}>
              {isToday && index === timeIndicatorIndex && (
                <div ref={currentTimeRef} className="flex items-center gap-2 my-1">
                  <div className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
                  <div className="flex-1 h-0.5 bg-red-400" />
                  <span className="text-xs text-red-500 font-semibold flex-shrink-0">
                    {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                  </span>
                </div>
              )}
              <SortableBlock
                block={block}
                isParentMode={isParentMode}
                isAnimating={isAnimating}
                animationDelay={index * 0.06}
                onToggleLock={() => toggleLock(block.id)}
                onDelete={() => deleteBlock(block.id)}
                onOpenInteractive={() => openInteractiveModal(block.id)}
              />
            </div>
          ))}
        </SortableContext>
      </DndContext>

      {/* Add Event FAB — parent mode */}
      {isParentMode && (
        <button
          onClick={onAddEvent}
          className="fixed bottom-6 right-6 bg-purple-500 hover:bg-purple-600 text-white text-3xl w-16 h-16 rounded-full shadow-xl flex items-center justify-center transition-colors touch-manipulation z-40"
          aria-label="Add event"
        >
          +
        </button>
      )}
    </div>
  );
}
