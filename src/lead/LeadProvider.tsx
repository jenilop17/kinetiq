import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { LeadContext } from '../config';
import { LeadModal } from '../components/LeadModal';

type LeadProviderValue = {
  /** Open the two-step enquiry modal from anywhere (with optional prefill context). */
  openLead: (context?: LeadContext) => void;
  leadOpen: boolean;
};

const LeadProviderContext = createContext<LeadProviderValue | null>(null);

export function LeadProvider({ children }: { children: ReactNode }) {
  const [leadOpen, setLeadOpen] = useState(false);
  const [leadContext, setLeadContext] = useState<LeadContext | null>(null);

  const openLead = useCallback((context?: LeadContext) => {
    setLeadContext(context ?? { source: 'website' });
    setLeadOpen(true);
  }, []);

  const closeLead = useCallback(() => setLeadOpen(false), []);

  const value = useMemo(() => ({ openLead, leadOpen }), [openLead, leadOpen]);

  return (
    <LeadProviderContext.Provider value={value}>
      {children}
      {leadOpen && <LeadModal context={leadContext} onClose={closeLead} />}
    </LeadProviderContext.Provider>
  );
}

export function useLead() {
  const ctx = useContext(LeadProviderContext);
  if (!ctx) throw new Error('useLead must be used inside <LeadProvider>');
  return ctx;
}
