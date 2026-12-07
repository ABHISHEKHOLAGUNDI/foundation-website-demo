import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { CAMPAIGNS, type Campaign } from '../data/campaigns';
import { DEMO_DONATIONS, type DemoDonationRecord } from '../data/adminDemo';

interface DemoStatePayload {
  heroHeadline: string;
  heroSubheadline: string;
  campaigns: Campaign[];
  donations: DemoDonationRecord[];
}

interface DemoStateContextValue extends DemoStatePayload {
  updateHeroCopy: (headline: string, subheadline: string) => void;
  recordSimulatedDonation: (input: {
    donorName: string;
    email: string;
    campaignSlug: string;
    campaignTitle: string;
    amount: number;
    anonymous: boolean;
  }) => DemoDonationRecord;
  resetDemoState: () => void;
}

const STORAGE_KEY = 'anjandri_phase1_demo_v1';

const DEFAULT_HERO_HEADLINE =
  'Every child deserves learning, nourishment, and a future shaped in dignity.';
const DEFAULT_HERO_SUBHEADLINE =
  'We stand alongside underserved families through neighbourhood learning centres, preventive health and nutrition outreach, safe care homes, and women’s livelihood collectives.';

function getInitialState(): DemoStatePayload {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<DemoStatePayload>;
      if (parsed.campaigns && parsed.donations) {
        return {
          heroHeadline: parsed.heroHeadline || DEFAULT_HERO_HEADLINE,
          heroSubheadline: parsed.heroSubheadline || DEFAULT_HERO_SUBHEADLINE,
          campaigns: parsed.campaigns,
          donations: parsed.donations,
        };
      }
    }
  } catch {
    // Ignore storage parse failures
  }
  return {
    heroHeadline: DEFAULT_HERO_HEADLINE,
    heroSubheadline: DEFAULT_HERO_SUBHEADLINE,
    campaigns: CAMPAIGNS,
    donations: DEMO_DONATIONS,
  };
}

const DemoStateContext = createContext<DemoStateContextValue | null>(null);

export function DemoStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoStatePayload>(getInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const updateHeroCopy = (headline: string, subheadline: string) => {
    setState((prev) => ({
      ...prev,
      heroHeadline: headline.trim() || DEFAULT_HERO_HEADLINE,
      heroSubheadline: subheadline.trim() || DEFAULT_HERO_SUBHEADLINE,
    }));
  };

  const recordSimulatedDonation = (input: {
    donorName: string;
    email: string;
    campaignSlug: string;
    campaignTitle: string;
    amount: number;
    anonymous: boolean;
  }) => {
    const nextNum = 42 + state.donations.length;
    const record: DemoDonationRecord = {
      id: `don-sim-${Date.now()}`,
      receiptNo: `DEMO-2026-00${nextNum}`,
      donorName: input.anonymous ? 'Anonymous Supporter' : `${input.donorName} (Demo Preview)`,
      email: input.email,
      campaign: input.campaignTitle,
      amount: input.amount,
      mode: 'UPI (Demo)',
      date: new Date().toISOString().slice(0, 10),
      status: 'Simulated',
      anonymous: input.anonymous,
    };

    setState((prev) => ({
      ...prev,
      donations: [record, ...prev.donations],
      campaigns: prev.campaigns.map((c) =>
        c.slug === input.campaignSlug
          ? {
              ...c,
              raisedAmount: c.raisedAmount + input.amount,
              supportersCount: c.supportersCount + 1,
            }
          : c
      ),
    }));

    return record;
  };

  const resetDemoState = () => {
    const fresh: DemoStatePayload = {
      heroHeadline: DEFAULT_HERO_HEADLINE,
      heroSubheadline: DEFAULT_HERO_SUBHEADLINE,
      campaigns: CAMPAIGNS,
      donations: DEMO_DONATIONS,
    };
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <DemoStateContext.Provider
      value={{
        ...state,
        updateHeroCopy,
        recordSimulatedDonation,
        resetDemoState,
      }}
    >
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext);
  if (!ctx) {
    throw new Error('useDemoState must be used inside DemoStateProvider');
  }
  return ctx;
}
