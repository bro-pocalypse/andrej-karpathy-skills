import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScheduleStore } from '../store/scheduleStore';
import { generateInteractiveContent } from '../lib/claude';
import type { Activity } from '../types';

function isActivity(activity: { name: string; icon: string }): activity is Activity {
  return 'category' in activity;
}

export default function InteractiveModal() {
  const interactiveModal = useScheduleStore(s => s.interactiveModal);
  const blocks = useScheduleStore(s => s.blocks);
  const closeInteractiveModal = useScheduleStore(s => s.closeInteractiveModal);
  const setInteractiveContent = useScheduleStore(s => s.setInteractiveContent);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const block = interactiveModal ? blocks.find(b => b.id === interactiveModal.blockId) : null;
  const activity = block ? block.activity : null;
  const content = interactiveModal?.content ?? block?.interactiveContent;

  const interactiveType =
    activity && isActivity(activity) ? activity.interactiveType : undefined;

  const fetchContent = async () => {
    if (!interactiveType || !interactiveModal) return;
    setLoading(true);
    setError(null);
    try {
      const result = await generateInteractiveContent(interactiveType);
      setInteractiveContent(interactiveModal.blockId, result);
    } catch (e) {
      setError('Could not load activity. Try again!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (interactiveModal && !content && !loading) {
      fetchContent();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interactiveModal?.blockId]);

  const open = !!interactiveModal;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4"
          onClick={e => { if (e.target === e.currentTarget) closeInteractiveModal(); }}
        >
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl max-h-[85vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4 flex-shrink-0">
              <div>
                <p className="text-3xl mb-1">{activity?.icon}</p>
                <h2 className="text-xl font-bold text-gray-900">
                  {activity?.name}
                </h2>
              </div>
              <button
                onClick={closeInteractiveModal}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none p-1 touch-manipulation"
              >
                ✕
              </button>
            </div>

            {/* Content area */}
            <div className="flex-1 overflow-y-auto">
              {loading && (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="text-4xl"
                  >
                    ✨
                  </motion.div>
                  <p className="text-gray-500 font-medium">Getting your activity ready…</p>
                </div>
              )}

              {error && !loading && (
                <div className="text-center py-8">
                  <p className="text-red-500 mb-4">{error}</p>
                  <button
                    onClick={fetchContent}
                    className="bg-blue-500 text-white px-6 py-3 rounded-2xl font-bold"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {content && !loading && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-gray-900">{content.title}</h3>

                  {content.ageSuitability && (
                    <p className="text-sm text-indigo-600 font-medium">
                      👶 {content.ageSuitability}
                    </p>
                  )}

                  <p className="text-sm text-gray-500">⏱ {content.estimatedTime}</p>

                  {/* Materials / Ingredients */}
                  <div>
                    <h4 className="font-bold text-gray-700 mb-2">
                      {interactiveType === 'recipe' ? '🛒 Ingredients' : '🧰 Materials'}
                    </h4>
                    <ul className="space-y-1">
                      {content.materialsOrIngredients.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-green-500 flex-shrink-0">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Steps */}
                  <div>
                    <h4 className="font-bold text-gray-700 mb-2">📋 Steps</h4>
                    <ol className="space-y-2">
                      {content.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                          <span className="flex-shrink-0 bg-blue-100 text-blue-700 font-bold rounded-full w-6 h-6 flex items-center justify-center text-xs">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {content && !loading && (
              <div className="mt-4 flex-shrink-0">
                <button
                  onClick={fetchContent}
                  className="w-full border-2 border-purple-300 text-purple-600 font-bold py-3 rounded-2xl text-base hover:bg-purple-50 transition-colors touch-manipulation"
                >
                  🎲 Try Another Idea
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
