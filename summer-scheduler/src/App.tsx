import { useEffect, useState } from 'react';
import { useScheduleStore } from './store/scheduleStore';
import Timeline from './components/Timeline';
import ShuffleButton from './components/ShuffleButton';
import AddEventModal from './components/AddEventModal';
import InteractiveModal from './components/InteractiveModal';

function formatDate(isoDate: string): string {
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
}

export default function App() {
  const initDay = useScheduleStore(s => s.initDay);
  const isParentMode = useScheduleStore(s => s.isParentMode);
  const toggleParentMode = useScheduleStore(s => s.toggleParentMode);
  const kidReroll = useScheduleStore(s => s.kidReroll);
  const parentReroll = useScheduleStore(s => s.parentReroll);
  const addEventModal = useScheduleStore(s => s.addEventModal);
  const setAddEventModal = useScheduleStore(s => s.setAddEventModal);
  const date = useScheduleStore(s => s.date);

  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    initDay();
  }, [initDay]);

  const handleKidShuffle = () => {
    setIsAnimating(true);
    kidReroll();
    setTimeout(() => setIsAnimating(false), 2600);
  };

  const handleParentReroll = () => {
    setIsAnimating(true);
    parentReroll();
    setTimeout(() => setIsAnimating(false), 2600);
  };

  return (
    <div className="min-h-svh bg-sky-50">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-gray-900 leading-tight">
              ☀️ Summer Scheduler
            </h1>
            <p className="text-sm text-gray-500">{formatDate(date)}</p>
          </div>
          <button
            onClick={toggleParentMode}
            className="flex items-center gap-1 text-sm font-semibold px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors touch-manipulation"
          >
            {isParentMode ? '👧 Kid View' : '👩 Parent Mode'}
          </button>
        </div>

        {/* Parent mode controls */}
        {isParentMode && (
          <div className="mt-2 flex gap-2">
            <button
              onClick={handleParentReroll}
              className="flex-1 flex items-center justify-center gap-1 text-sm font-semibold px-3 py-2 rounded-xl bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors touch-manipulation"
            >
              🔄 Reshuffle
            </button>
            <button
              onClick={() => setAddEventModal(true)}
              className="flex-1 flex items-center justify-center gap-1 text-sm font-semibold px-3 py-2 rounded-xl bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors touch-manipulation"
            >
              ＋ Add Event
            </button>
          </div>
        )}
      </header>

      {/* Kid mode shuffle button */}
      {!isParentMode && (
        <div className="px-4 pt-4">
          <ShuffleButton onShuffle={handleKidShuffle} />
        </div>
      )}

      {/* Timeline */}
      <main className="px-4 pt-3">
        <Timeline
          isAnimating={isAnimating}
          onAddEvent={() => setAddEventModal(true)}
        />
      </main>

      {/* Modals */}
      <AddEventModal open={addEventModal} onClose={() => setAddEventModal(false)} />
      <InteractiveModal />
    </div>
  );
}
