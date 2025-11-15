import React from 'react';
import { Reminder } from '../types';
import { EditIcon, TrashIcon, RepeatIcon } from './Icons';

interface ReminderItemProps {
  reminder: Reminder;
  onEdit: (reminder: Reminder) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const ReminderItem: React.FC<ReminderItemProps> = ({ reminder, onEdit, onDelete, onToggleComplete }) => {
  const formattedDate = new Date(reminder.dateTime).toLocaleDateString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = new Date(reminder.dateTime).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`
      group p-4 rounded-lg shadow-md border transition-all duration-300 flex items-start space-x-4
      ${reminder.isCompleted 
        ? 'bg-black/5 dark:bg-gray-800/20 border-gray-900/10 dark:border-gray-700/30 opacity-70' 
        : 'bg-black/5 dark:bg-gray-900/20 backdrop-blur-sm border-gray-900/10 dark:border-gray-500/30 hover:shadow-gray-500/20 hover:border-gray-400 dark:hover:border-gray-500 transform hover:scale-[1.02]'}
    `}>
      <input
        type="checkbox"
        checked={reminder.isCompleted}
        onChange={() => onToggleComplete(reminder.id)}
        className="mt-1 h-5 w-5 flex-shrink-0 rounded border-gray-400 text-gray-900 dark:text-gray-200 focus:ring-gray-600 cursor-pointer bg-transparent dark:border-gray-500/50"
      />
      <div className="flex-grow">
        <p className={`font-semibold text-gray-900 dark:text-white ${reminder.isCompleted ? 'line-through text-gray-600 dark:text-gray-400' : ''}`}>
          {reminder.title}
        </p>
        {reminder.description && (
          <p className={`text-sm text-gray-700 dark:text-gray-300 mt-1 ${reminder.isCompleted ? 'line-through text-gray-600 dark:text-gray-400' : ''}`}>
            {reminder.description}
          </p>
        )}
        <div className="mt-2 flex items-center space-x-4 text-xs text-gray-600 dark:text-gray-400">
          <span>{formattedDate} at {formattedTime}</span>
          {reminder.repeat !== 'None' && (
            <span className="flex items-center">
              <RepeatIcon className="w-3 h-3 mr-1" />
              {reminder.repeat}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center sm:space-x-1 space-y-2 sm:space-y-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button onClick={() => onEdit(reminder)} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Edit reminder">
          <EditIcon className="w-4 h-4 text-gray-800 dark:text-gray-300" />
        </button>
        <button onClick={() => onDelete(reminder.id)} className="p-2 rounded-full hover:bg-red-500/20" aria-label="Delete reminder">
          <TrashIcon className="w-4 h-4 text-red-500" />
        </button>
      </div>
    </div>
  );
};

export default ReminderItem;