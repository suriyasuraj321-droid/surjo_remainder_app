import React from 'react';
import { FilterOption } from '../types';
import { SettingsIcon, SearchIcon, BellIcon } from './Icons';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filter: FilterOption;
  setFilter: (filter: FilterOption) => void;
  onOpenSettings: () => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery, filter, setFilter, onOpenSettings }) => {
  const filterOptions: FilterOption[] = ['Upcoming', 'Completed'];

  return (
    <header className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
            <BellIcon className="w-8 h-8 text-gray-900 dark:text-gray-200"/>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white font-orbitron tracking-wide">
              Surjo's Reminder
            </h1>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            aria-label="Open settings"
          >
            <SettingsIcon className="w-6 h-6 text-gray-900 dark:text-gray-300" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon className="h-5 w-5 text-gray-500 dark:text-gray-300" />
        </div>
        <input
          type="text"
          placeholder="Search reminders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-900/20 dark:border-gray-500/30 rounded-lg bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm focus:ring-2 focus:ring-gray-900/50 dark:focus:ring-white/50 focus:outline-none transition-shadow"
        />
      </div>

      <div className="flex space-x-2 bg-black/5 dark:bg-white/5 backdrop-blur-sm p-1 rounded-lg">
        {filterOptions.map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            className={`w-full py-2 px-4 text-sm font-semibold rounded-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-opacity-75 ${
              filter === option
                ? 'bg-white text-black shadow-lg dark:bg-black/50 dark:text-white'
                : 'text-gray-700 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-black/20'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;