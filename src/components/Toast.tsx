import React, { useEffect, useState } from 'react';
import { ToastMessage } from '../types';

interface ToastProps {
  message: ToastMessage;
  onDismiss: (id: number) => void;
}

const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(message.id), 300);
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [message, onDismiss]);

  const bgStyle = message.type === 'success' 
    ? 'bg-green-500/80 border-green-400/50' 
    : 'bg-red-500/80 border-red-400/50';

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg text-white shadow-lg backdrop-blur-sm border transition-all duration-300 ${bgStyle} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      {message.message}
    </div>
  );
};

export default Toast;