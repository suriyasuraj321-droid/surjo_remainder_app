import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Reminder, FilterOption, ToastMessage, RepeatOption } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { fetchReminders, insertReminder, updateReminder as updateReminderDb, deleteReminder as deleteReminderDb, toggleComplete as toggleCompleteDb } from '@/services/supabase';
import Header from '@/components/Header';
import ReminderList from '@/components/ReminderList';
import AddReminderButton from '@/components/AddReminderButton';
import ReminderModal from '@/components/ReminderModal';
import SettingsModal from '@/components/SettingsModal';
import Toast from '@/components/Toast';
import { PlusIcon } from '@/components/Icons';

const getInitialTheme = (): 'light' | 'dark' => 'dark';


const App: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterOption>('Upcoming');
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', getInitialTheme());
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [notificationSound, setNotificationSound] = useLocalStorage<string>('notificationSound', 'Default');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {};

  // Show toast helper
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  const handleAddReminder = async (reminder: Omit<Reminder, 'id' | 'isCompleted'>) => {
    try {
      const created = await insertReminder(reminder);
      setReminders(prev => [...prev, created]);
      showToast('Reminder added successfully!');
    } catch {
      showToast('Failed to add reminder', 'error');
    }
  };

  const handleUpdateReminder = async (updatedReminder: Reminder) => {
    try {
      const saved = await updateReminderDb(updatedReminder);
      setReminders(prev => prev.map(r => (r.id === saved.id ? saved : r)));
      setEditingReminder(null);
      showToast('Reminder updated successfully!');
    } catch {
      showToast('Failed to update reminder', 'error');
    }
  };
  
  const handleDeleteReminder = useCallback(async (id: string) => {
    try {
      await deleteReminderDb(id);
      setReminders(prev => prev.filter(r => r.id !== id));
      showToast('Reminder deleted.', 'error');
    } catch {
      showToast('Failed to delete reminder', 'error');
    }
  }, []);

  const handleToggleComplete = useCallback(async (id: string) => {
    setReminders(prev => prev.map(r => (r.id === id ? { ...r, isCompleted: !r.isCompleted } : r)));
    const next = reminders.find(r => r.id === id)?.isCompleted ? false : true;
    try {
      await toggleCompleteDb(id, next);
    } catch {
      setReminders(prev => prev.map(r => (r.id === id ? { ...r, isCompleted: !r.isCompleted } : r)));
      showToast('Failed to toggle', 'error');
    }
  }, [reminders]);
  
  useEffect(() => {
    (async () => {
      try {
        const data = await fetchReminders();
        setReminders(data);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);
  
  const openAddModal = () => {
    setEditingReminder(null);
    setIsReminderModalOpen(true);
  };
  
  const openEditModal = useCallback((reminder: Reminder) => {
    setEditingReminder(reminder);
    setIsReminderModalOpen(true);
  }, []);

  const filteredReminders = useMemo(() => {
    return reminders
      .filter(reminder => {
        const matchesSearch = reminder.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          reminder.description.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        switch (filter) {
          case 'Completed':
            return reminder.isCompleted;
          case 'Upcoming':
            return !reminder.isCompleted;
          default:
            return true;
        }
      })
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
  }, [reminders, searchQuery, filter]);
  
  return (
    <div className="min-h-screen font-sans text-gray-900 dark:text-gray-200 transition-colors duration-300">
      <div className="container mx-auto max-w-3xl p-4 sm:p-6 bg-black/5 dark:bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 dark:border-black/20 shadow-lg">
        <Header 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filter={filter}
          setFilter={setFilter}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
        />
        
        <main className="mt-6">
          {isLoading ? (
            <div className="text-center py-16 px-4 text-gray-400">Loading…</div>
          ) : (
          <ReminderList 
            reminders={filteredReminders}
            onEdit={openEditModal}
            onDelete={handleDeleteReminder}
            onToggleComplete={handleToggleComplete}
          />
          )}
          {filteredReminders.length === 0 && (
            <div className="text-center py-16 px-4">
               <p className="text-gray-600 dark:text-gray-400">
                {filter === 'Completed' ? 'No completed reminders yet.' : 'No upcoming reminders.'}
              </p>
               <button onClick={openAddModal} className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-lg text-white bg-gradient-to-br from-gray-800 to-black dark:from-gray-200 dark:to-white dark:text-black hover:shadow-gray-500/50 dark:hover:shadow-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:focus:ring-offset-gray-800 transition-shadow">
                 <PlusIcon className="w-5 h-5 mr-2" />
                 Create First Reminder
              </button>
            </div>
          )}
        </main>
      </div>

      <AddReminderButton onClick={openAddModal} />

      {isReminderModalOpen && (
        <ReminderModal 
          isOpen={isReminderModalOpen}
          onClose={() => setIsReminderModalOpen(false)}
          onSave={editingReminder ? handleUpdateReminder : handleAddReminder}
          reminder={editingReminder}
        />
      )}

      {isSettingsModalOpen && (
        <SettingsModal
          isOpen={isSettingsModalOpen}
          onClose={() => setIsSettingsModalOpen(false)}
          notificationSound={notificationSound}
          setNotificationSound={setNotificationSound}
        />
      )}
      
      {toast && (
        <Toast
          message={toast}
          onDismiss={(id: number) => {
            // only clear if the id matches the current toast (avoids race conditions)
            setToast((current) => (current && current.id === id ? null : current));
          }}
        />
      )}
    </div>
  );
};

export default App;