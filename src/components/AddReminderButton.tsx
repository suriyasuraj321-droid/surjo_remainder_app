import React from 'react';
import { PlusIcon } from './Icons';

interface AddReminderButtonProps {
  onClick: () => void;
}

const AddReminderButton: React.FC<AddReminderButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-gradient-to-br from-gray-800 to-black text-white dark:from-gray-200 dark:to-white dark:text-black rounded-full p-4 shadow-lg hover:shadow-gray-500/50 dark:hover:shadow-white/20 focus:outline-none focus:ring-4 focus:ring-gray-400/50 dark:focus:ring-offset-gray-900 transition-all transform hover:scale-110 hover:rotate-12"
      aria-label="Add new reminder"
    >
      <PlusIcon className="w-6 h-6" />
    </button>
  );
};

export default AddReminderButton;