import React, { useState, useEffect, useCallback } from 'react';
import { Reminder, RepeatOption } from '../types';
import { REPEAT_OPTIONS } from '../constants';
import { getSmartSuggestion } from '../services/geminiService';
import { CloseIcon, SparklesIcon } from './Icons';

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (reminder: Reminder | Omit<Reminder, 'id' | 'isCompleted'>) => void;
  reminder: Reminder | null;
}

const ReminderModal: React.FC<ReminderModalProps> = ({ isOpen, onClose, onSave, reminder }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [repeat, setRepeat] = useState<RepeatOption>(RepeatOption.NONE);
  const [error, setError] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);

  useEffect(() => {
    if (reminder) {
      setTitle(reminder.title);
      setDescription(reminder.description);
      setDateTime(new Date(reminder.dateTime).toISOString().slice(0, 16));
      setRepeat(reminder.repeat);
    } else {
      const defaultDate = new Date();
      defaultDate.setHours(defaultDate.getHours() + 1);
      defaultDate.setMinutes(0);
      setTitle('');
      setDescription('');
      setDateTime(defaultDate.toISOString().slice(0, 16));
      setRepeat(RepeatOption.NONE);
    }
  }, [reminder, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setError('');

    const reminderData = {
      title,
      description,
      dateTime,
      repeat,
    };

    if (reminder) {
      onSave({ ...reminder, ...reminderData });
    } else {
      onSave(reminderData);
    }
    onClose();
  };

  const handleSmartSuggest = useCallback(async () => {
    if (!title.trim()) return;
    setIsSuggesting(true);
    try {
      const suggestion = await getSmartSuggestion(title);
      if (suggestion && !suggestion.toLowerCase().includes('could not')) {
        setTitle(suggestion);
      }
    } finally {
      setIsSuggesting(false);
    }
  }, [title]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gradient-to-br from-white/10 to-transparent dark:from-gray-900/50 dark:to-gray-800/40 backdrop-blur-lg border border-gray-400/20 shadow-2xl rounded-lg w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white font-orbitron">
                {reminder ? 'Edit Reminder' : 'New Reminder'}
              </h2>
              <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10">
                <CloseIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-800 dark:text-gray-300">Title</label>
                <div className="mt-1 relative">
                  <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full pr-10 border border-gray-400/50 dark:border-gray-500/50 rounded-lg p-2 bg-transparent focus:ring-2 focus:ring-gray-900/50 dark:focus:ring-white/50 focus:outline-none transition-shadow"
                    placeholder="e.g., Team meeting"
                  />
                  <button type="button" onClick={handleSmartSuggest} disabled={isSuggesting || !title.trim()} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed" title="Smart Suggest">
                    {isSuggesting ? (
                      <div className="w-5 h-5 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <SparklesIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-800 dark:text-gray-300">Description</label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full mt-1 border border-gray-400/50 dark:border-gray-500/50 rounded-lg p-2 bg-transparent focus:ring-2 focus:ring-gray-900/50 dark:focus:ring-white/50 focus:outline-none transition-shadow"
                  rows={3}
                  placeholder="(Optional)"
                ></textarea>
              </div>

              <div>
                <label htmlFor="dateTime" className="block text-sm font-medium text-gray-800 dark:text-gray-300">Date & Time</label>
                <input
                  id="dateTime"
                  type="datetime-local"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  className="w-full mt-1 border border-gray-400/50 dark:border-gray-500/50 rounded-lg p-2 bg-transparent focus:ring-2 focus:ring-gray-900/50 dark:focus:ring-white/50 focus:outline-none transition-shadow dark:[color-scheme:dark]"
                />
              </div>

              <div>
                <label htmlFor="repeat" className="block text-sm font-medium text-gray-800 dark:text-gray-300">Repeat</label>
                <select
                  id="repeat"
                  value={repeat}
                  onChange={(e) => setRepeat(e.target.value as RepeatOption)}
                  className="w-full mt-1 border border-gray-400/50 dark:border-gray-500/50 rounded-lg p-2 bg-transparent focus:ring-2 focus:ring-gray-900/50 dark:focus:ring-white/50 focus:outline-none transition-shadow"
                >
                  {REPEAT_OPTIONS.map(opt => <option key={opt} value={opt} className="bg-white dark:bg-gray-800">{opt}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-black/10 dark:bg-black/20 px-6 py-4 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-900 bg-gray-200/80 dark:bg-gray-600/50 dark:text-gray-200 border border-gray-300/50 dark:border-gray-500/50 rounded-lg hover:bg-gray-300/80 dark:hover:bg-gray-500/50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-br from-gray-800 to-black dark:from-gray-200 dark:to-white dark:text-black border border-transparent rounded-lg hover:shadow-lg hover:shadow-gray-500/50 dark:hover:shadow-white/20 transition-shadow">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReminderModal;