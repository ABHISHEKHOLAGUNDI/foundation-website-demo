import { useState, useMemo, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  Info,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PageHead } from '../../components/PageHead';
import { PageHero } from '../../components/PageHero';
import { Modal } from '../../components/Modal';
import { PlaceholderBadge } from '../../components/PlaceholderBadge';
import { useDemoState } from '../../components/DemoStateContext';
import { FOUNDATION_CONFIG } from '../../data/foundationConfig';
import type { DemoDonationRecord } from '../../data/adminDemo';

const PRESET_AMOUNTS = [
  { amount: 750, label: '1 Annual School Kit' },
  { amount: 1500, label: 'Family Nutrition Pack' },
  { amount: 2500, label: '1 Month Child Care' },
  { amount: 7200, label: '1 Year Education' },
  { amount: 15000, label: 'Health Camp Unit' },
  { amount: 30000, label: 'Full-Year Support' },
];

export function DonatePage() {
  const { campaigns, recordSimulatedDonation } = useDemoState();
  const [searchParams] = useSearchParams();
  const initialCampaignSlug = searchParams.get('campaign') || 'general';
  const initialAmountParam = Number(searchParams.get('amount') || 2500);
  const initialPurposeParam = searchParams.get('purpose') || '';

  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(
    PRESET_AMOUNTS.some((p) => p.amount === initialAmountParam) ? initialAmountParam : 'custom'
  );
  const [customAmount, setCustomAmount] = useState<string>(
    PRESET_AMOUNTS.some((p) => p.amount === initialAmountParam) ? '' : String(initialAmountParam || 2500)
  );
  const [campaignSlug, setCampaignSlug] = useState<string>(
    campaigns.some((c) => c.slug === initialCampaignSlug) ? initialCampaignSlug : 'general'
  );
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [showTaxFields, setShowTaxFields] = useState(false);
  const [address, setAddress] = useState('');
  const [pan, setPan] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [commsConsent, setCommsConsent] = useState(true);
  const [error, setError] = useState('');
  const [simulatedReceipt, setSimulatedReceipt] = useState<DemoDonationRecord | null>(null);

  const effectiveAmount = useMemo(() => {
    if (selectedPreset !== 'custom') return selectedPreset;
    const parsed = Number(customAmount);
    return Number.isFinite(parsed) ? Math.max(0, Math.round(parsed)) : 0;
  }, [selectedPreset, customAmount]);

  const selectedCampaign = useMemo(() => {
    if (campaignSlug === 'general') {
      return {
        title: initialPurposeParam || 'General Foundation Corpus (Education, Health & Care)',
        unitBreakdown: 'Allocated across urgent verified community priorities',
      };
    }
    const found = campaigns.find((c) => c.slug === campaignSlug);
    return found
      ? { title: found.title, unitBreakdown: found.unitBreakdown }
      : {
          title: 'General Foundation Corpus',
          unitBreakdown: 'Allocated across urgent community priorities',
        };
  }, [campaignSlug, campaigns, initialPurposeParam]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (effectiveAmount < 100) {
      setError('Please select a preset amount or enter a custom amount of at least ₹100.');
      return;
    }
    if (!anonymous && !donorName.trim()) {
      setError('Please enter your full name, or select the Anonymous Donation option.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address for the demonstration acknowledgement preview.');
      return;
    }
    if (phone.trim().length < 8) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (showTaxFields && pan.trim() && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(pan.trim())) {
      setError('Optional PAN format appears invalid (expected 10 characters, e.g., ABCDE1234F).');
      return;
    }

    setError('');
    const record = recordSimulatedDonation({
      donorName: donorName.trim(),
      email: email.trim(),
      campaignSlug,
      campaignTitle: selectedCampaign.title,
      amount: effectiveAmount,
      anonymous,
    });
    setSimulatedReceipt(record);
  };

  return (
    <>
      <PageHead
        title="Donate (Phase 1 UI Preview)"
        description="Interactive Phase 1 donation frontend preview for Anjandri Foundation. No live payments are processed in Phase 1."
      />
      <PageHero
        eyebrow="Support the Mission"
        title="Contribute to Anjandri Foundation"
        description="Choose a focus area and contribution unit below. Every rupee is structured for transparent programme stewardship."
        breadcrumbs={[{ label: 'Donate' }]}
        hasPlaceholderNote
        placeholderNote="Phase 1 Frontend Preview Only — Payment gateway & 80G processing connect in Phase 2"
      />

      <section className="py-8 pb-28 sm:py-14 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#C98A1B]/45 bg-[#C98A1B]/10 p-3.5 text-xs text-[#5C3D07] sm:mb-8 sm:p-4 sm:text-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C2592B]" />
            <div>
              <p className="font-semibold">
                Phase 1 Demonstration Interface — No Real Payments Processed
              </p>
              <p className="mt-0.5 text-xs leading-relaxed">
                Preview the interactive donor flow below. Completing the demo checkout updates the
                campaign progress and `/admin` demonstration ledger locally in your browser—no
                real payment credentials are collected or stored.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              {/* 1. Campaign */}
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-7 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-lg font-semibold text-[#162620] sm:text-xl">
                    1. Select Campaign or Purpose
                  </h2>
                  <PlaceholderBadge compact label="Demo Appeals" />
                </div>
                <select
                  value={campaignSlug}
                  onChange={(e) => setCampaignSlug(e.target.value)}
                  aria-label="Select campaign or donation purpose"
                  className="w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base text-[#162620] md:text-sm"
                >
                  <option value="general">
                    General Foundation Fund — Greatest Community Need
                  </option>
                  {campaigns.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <div className="rounded-md bg-[#F3EFE6]/80 px-3.5 py-2.5 text-xs text-[#4A5952]">
                  <span className="font-semibold text-[#1E4D3B]">Purpose: </span>
                  {selectedCampaign.title} — {selectedCampaign.unitBreakdown}.
                </div>
              </div>

              {/* 2. Amount Selection (2-col on mobile) */}
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-7 space-y-4">
                <h2 className="font-serif text-lg font-semibold text-[#162620] sm:text-xl">
                  2. Choose Contribution Amount (INR)
                </h2>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
                  {PRESET_AMOUNTS.map((item) => {
                    const active = selectedPreset === item.amount;
                    return (
                      <button
                        key={item.amount}
                        type="button"
                        onClick={() => {
                          setSelectedPreset(item.amount);
                          setError('');
                        }}
                        className={`rounded-lg border p-3 text-left transition-all active:scale-[0.98] sm:p-3.5 ${
                          active
                            ? 'border-[#C2592B] bg-[#C2592B]/8 ring-1 ring-[#C2592B]'
                            : 'border-[#E2DDD2] bg-white hover:border-[#1E4D3B]/40'
                        }`}
                      >
                        <p className="font-serif text-lg font-semibold text-[#162620] sm:text-xl">
                          ₹{item.amount.toLocaleString('en-IN')}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-tight text-[#4A5952]">{item.label}</p>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#162620]">
                    Or Enter Custom Amount (₹)
                  </label>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    <div className="relative flex-1">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-semibold text-[#4A5952]">
                        ₹
                      </span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={100}
                        step={50}
                        value={selectedPreset === 'custom' ? customAmount : ''}
                        onFocus={() => setSelectedPreset('custom')}
                        onChange={(e) => {
                          setSelectedPreset('custom');
                          setCustomAmount(e.target.value);
                        }}
                        placeholder="Enter amount (min ₹100)"
                        aria-label="Custom donation amount in INR"
                        className="w-full rounded-md border border-[#E2DDD2] bg-white py-2.5 pl-8 pr-3.5 text-base text-[#162620] md:text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Donor Details */}
              <div className="rounded-xl border border-[#E2DDD2] bg-[#FAF8F4] p-4 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-lg font-semibold text-[#162620] sm:text-xl">
                    3. Supporter Details
                  </h2>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#1E4D3B]">
                    <input
                      type="checkbox"
                      checked={anonymous}
                      onChange={(e) => setAnonymous(e.target.checked)}
                      className="h-4 w-4 rounded border-[#E2DDD2] accent-[#1E4D3B]"
                    />
                    <span>Make anonymous</span>
                  </label>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#162620]">
                      Donor Full Name {anonymous ? '(Optional when anonymous)' : '*'}
                    </label>
                    <input
                      type="text"
                      required={!anonymous}
                      disabled={anonymous}
                      value={anonymous ? 'Anonymous Supporter' : donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Full legal name for receipt"
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base disabled:bg-[#F3EFE6] disabled:text-[#4A5952] md:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#162620]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      inputMode="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#162620]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
                    />
                  </div>
                </div>

                <div className="border-t border-[#E2DDD2] pt-3.5">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#162620]">
                    <input
                      type="checkbox"
                      checked={showTaxFields}
                      onChange={(e) => setShowTaxFields(e.target.checked)}
                      className="h-4 w-4 rounded border-[#E2DDD2] accent-[#1E4D3B]"
                    />
                    <span>Include optional Address &amp; PAN (for 80G readiness)</span>
                  </label>

                  {showTaxFields && (
                    <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#162620]">
                          PAN Number (Optional)
                        </label>
                        <input
                          type="text"
                          maxLength={10}
                          value={pan}
                          onChange={(e) => setPan(e.target.value.toUpperCase())}
                          placeholder="ABCDE1234F"
                          className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 font-mono text-base uppercase md:text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#162620]">
                          City / Postal Address (Optional)
                        </label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Street, City, State, PIN"
                          className="mt-1 w-full rounded-md border border-[#E2DDD2] bg-white px-3.5 py-2.5 text-base md:text-sm"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-md bg-[#F3EFE6]/70 p-3 text-xs text-[#4A5952]">
                  <input
                    type="checkbox"
                    checked={commsConsent}
                    onChange={(e) => setCommsConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#E2DDD2] accent-[#1E4D3B]"
                  />
                  <span>
                    Send me occasional programme impact updates and annual transparency
                    newsletters (optional).
                  </span>
                </label>

                {error && (
                  <p className="rounded-md border border-[#C2592B]/30 bg-[#C2592B]/10 p-3 text-xs font-medium text-[#A2471F] lg:hidden">
                    {error}
                  </p>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN (Desktop Summary) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <div className="rounded-xl border border-[#E2DDD2] bg-[#F3EFE6]/85 p-5 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-semibold text-[#162620]">
                    Contribution Summary
                  </h2>
                  <PlaceholderBadge alwaysShow compact label="Phase 1 UI" />
                </div>

                <dl className="space-y-3 border-y border-[#E2DDD2] py-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4A5952]">Selected Purpose</dt>
                    <dd className="text-right font-medium text-[#162620]">
                      {selectedCampaign.title}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4A5952]">Supporter</dt>
                    <dd className="font-medium text-[#162620]">
                      {anonymous ? 'Anonymous' : donorName.trim() || 'Named Supporter'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#4A5952]">80G Tax Info Status</dt>
                    <dd className="font-mono text-xs text-[#7C520B]">
                      {FOUNDATION_CONFIG.registration.reg80G}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-2 border-t border-[#E2DDD2]">
                    <dt className="font-semibold text-[#162620]">Total Preview Amount</dt>
                    <dd className="font-serif text-3xl font-semibold text-[#1E4D3B]">
                      ₹{effectiveAmount.toLocaleString('en-IN')}
                    </dd>
                  </div>
                </dl>

                {error && (
                  <p className="rounded-md border border-[#C2592B]/30 bg-[#C2592B]/10 p-3 text-xs font-medium text-[#A2471F]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C2592B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#A2471F] transition-colors"
                >
                  <Heart className="h-4 w-4" />
                  <span>Continue to Payment (Demo Preview)</span>
                </button>

                <div className="space-y-2 text-xs text-[#4A5952]">
                  <p className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#1E4D3B]" />
                    <span>
                      Phase 2 will integrate PCI-DSS encrypted Indian payment gateways (Razorpay / Cashfree).
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1E4D3B]" />
                    <span>
                      Review our{' '}
                      <Link to="/refund-policy" className="underline hover:text-[#162620]">
                        Donation &amp; Refund Policy
                      </Link>
                      .
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-[#1E4D3B]/35 bg-[#FAF8F4] p-5 text-xs text-[#4A5952] space-y-1.5">
                <p className="flex items-center gap-1.5 font-semibold text-[#162620]">
                  <Info className="h-4 w-4 text-[#C2592B]" />
                  <span>Direct Bank Transfer / UPI Slot (Pending Phase 2)</span>
                </p>
                <p>
                  Verified NEFT/RTGS bank account details and foundation UPI QR code will be
                  displayed here once confirmed by Anjandri Foundation’s trustees.
                </p>
              </div>
            </aside>

            {/* Mobile Sticky Checkout Footer */}
            <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2DDD2] bg-[#FAF8F4]/95 px-4 py-3 backdrop-blur-md shadow-[0_-4px_20px_rgba(22,38,32,0.1)] lg:hidden">
              <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-[#4A5952]">Preview Total</p>
                  <p className="font-serif text-xl font-semibold text-[#1E4D3B]">
                    ₹{effectiveAmount.toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  type="submit"
                  className="inline-flex flex-1 max-w-[230px] items-center justify-center gap-2 rounded-md bg-[#C2592B] px-4 py-3 text-sm font-semibold text-white shadow-sm active:scale-[0.99]"
                >
                  <Heart className="h-4 w-4" />
                  <span>Continue (Demo)</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Simulated Phase 1 Checkout Modal */}
      <Modal
        open={Boolean(simulatedReceipt)}
        onClose={() => setSimulatedReceipt(null)}
        title="Simulated Payment Preview (Phase 1)"
        subtitle={simulatedReceipt ? `Demo Ref: ${simulatedReceipt.receiptNo}` : ''}
      >
        {simulatedReceipt && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-lg border border-[#1E4D3B]/25 bg-[#F3EFE6] p-4">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#C2592B]" />
              <div className="text-xs leading-relaxed text-[#162620]">
                <p className="font-semibold">Demonstration Checkout State Only</p>
                <p className="mt-1 text-[#4A5952]">
                  No real money was charged. For demonstration, this simulated entry has been
                  recorded in your local browser preview so you can see the updated progress on{' '}
                  <Link to="/campaigns" className="font-semibold text-[#1E4D3B] underline">
                    Campaigns
                  </Link>{' '}
                  and inside the{' '}
                  <Link to="/admin" className="font-semibold text-[#1E4D3B] underline">
                    Admin Donations Ledger
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#E2DDD2] bg-[#FAF8F4] p-4 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-[#4A5952]">Simulated Amount:</span>
                <span className="font-serif text-lg font-semibold text-[#1E4D3B]">
                  ₹{simulatedReceipt.amount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between gap-4 text-xs">
                <span className="text-[#4A5952]">Purpose:</span>
                <span className="text-right font-medium text-[#162620]">{simulatedReceipt.campaign}</span>
              </div>
              <div className="flex justify-between gap-4 text-xs">
                <span className="text-[#4A5952]">Donor:</span>
                <span className="text-right font-medium text-[#162620]">
                  {simulatedReceipt.donorName} ({simulatedReceipt.email})
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#4A5952]">Newsletter Opt-in:</span>
                <span className="font-mono text-[#162620]">{commsConsent ? 'Yes' : 'No'}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSimulatedReceipt(null)}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E4D3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15382A]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Done Previewing</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
