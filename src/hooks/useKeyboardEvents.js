import { useEffect } from 'react';

export const useKeyboardEvents = (callbacks) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (callbacks[e.key]) {
        callbacks[e.key]();
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [callbacks]);
};