import { createContext, useState, type ReactNode } from 'react';
import { mockRequests } from '../data/mockRequests';
import type { ServiceRequest } from '../types';

export interface RequestsContextType {
  requests: ServiceRequest[];
  addRequest: (request: ServiceRequest) => void;
  updateRequest: (id: string, updates: Partial<ServiceRequest>) => void;
}

export const RequestsContext = createContext<RequestsContextType>({
  requests: mockRequests,
  addRequest: () => {},
  updateRequest: () => {},
});

export function RequestsProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<ServiceRequest[]>(mockRequests);

  const addRequest = (request: ServiceRequest) => {
    setRequests((prev) => [request, ...prev]);
  };

  const updateRequest = (id: string, updates: Partial<ServiceRequest>) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  };

  return (
    <RequestsContext.Provider value={{ requests, addRequest, updateRequest }}>
      {children}
    </RequestsContext.Provider>
  );
}
