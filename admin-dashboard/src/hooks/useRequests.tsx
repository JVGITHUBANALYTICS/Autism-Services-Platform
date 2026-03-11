import { useContext } from 'react';
import { RequestsContext } from '../context/RequestsContext';

export function useRequests() {
  const context = useContext(RequestsContext);
  if (!context) {
    throw new Error('useRequests must be used within a RequestsProvider');
  }
  return context;
}
