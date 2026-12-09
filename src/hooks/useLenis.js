import { useContext } from 'react';
import { SmoothScrollContext } from '../context/SmoothScrollContext';

export function useLenis() {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error('useLenis must be used within a SmoothScrollProvider');
  }
  return context;
}
