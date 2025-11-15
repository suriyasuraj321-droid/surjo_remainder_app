import React from 'react';
import { CloseIcon } from './Icons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notificationSound: string;
  setNotificationSound: (sound: string) => void;
}

const soundOptions = ['Default', 'Bell', 'Chime', 'Digital', 'Ding'];

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, notificationSound, setNotificationSound }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gradient-to-br from-white/10 to-transparent dark:from-gray-900/50 dark:to-gray-800/40 backdrop-blur-lg border border-gray-400/20 shadow-2xl rounded-lg w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white font-orbitron">Settings</h2>
            <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10">
              <CloseIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          </div>

          <div className="space-y-4">
             <div>
                <label htmlFor="notification-sound" className="block text-sm font-medium text-gray-800 dark:text-gray-300 mb-1">Notification Sound</label>
                <select
                  id="notification-sound"
                  value={notificationSound}
                  onChange={(e) => setNotificationSound(e.target.value)}
                  className="w-full border border-gray-400/50 dark:border-gray-500/50 rounded-lg p-2 bg-transparent focus:ring-2 focus:ring-gray-900/50 dark:focus:ring-white/50 focus:outline-none transition-shadow"
                >
                  {soundOptions.map(sound => <option key={sound} value={sound} className="bg-white dark:bg-gray-800">{sound}</option>)}
                </select>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;