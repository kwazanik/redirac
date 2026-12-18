import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import {
  BILLING_OPTIONS,
  FAQS,
  PLANS,
  type BillingCycle,
} from '../data/catalog';

interface FaqAndTrialSectionProps {
  selectedPlanId: string;
  billingCycle: BillingCycle;
  onSelectPlanId: (planId: string) => void;
}

const DEVICE_OPTIONS = [
  'Amazon Firestick / Fire TV',
  'Samsung / LG Smart TV',
  'Android TV / Google TV',
  'Apple TV / iPhone / iPad',
  'Windows / Mac / Web Player',
];

export function FaqAndTrialSection({
  selectedPlanId,
  billingCycle,
  onSelectPlanId,
}: FaqAndTrialSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [email, setEmail] = useState('');
  const [device, setDevice] = useState(DEVICE_OPTIONS[0]);
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const activePlan = PLANS.find((p) => p.id === selectedPlanId) ?? PLANS[1];
  const billingLabel =
    BILLING_OPTIONS.find((b) => b.id === billingCycle)?.label ?? '1 Month';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!validEmail) {
      setError('Enter a valid email address to receive your trial login.');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
  }

  return (
    <section id="faq" className="border-b border-white/10 bg-[#0D0F14] py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight tracking-tight text-[#F5F5F7]">
            Common questions
          </h2>
          <p className="mt-3 text-base text-[#9BA1AE]">
            Straight answers before you try a stream.
          </p>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#F5F5F7] transition-colors hover:text-amber-300"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[#9BA1AE] transition-transform duration-150 ease-settle ${
                        isOpen ? 'rotate-180 text-amber-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-[#A8AEBC]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div id="trial" className="scroll-mt-24 lg:col-span-6">
          <div className="rounded-xl border border-white/10 bg-[#12141A] p-7 sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight text-[#F5F5F7]">
              Request your 24-hour free trial
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9BA1AE]">
              We send your M3U playlist link, Xtream Codes login, and quick setup steps straight to your inbox. No card needed.
            </p>

            {submittedEmail ? (
              <div className="mt-7 rounded-lg border border-amber-400/30 bg-amber-400/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-[#F5F5F7]">
                      Trial request received
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#D6DAE2]">
                      We prepared your <span className="font-medium text-white">{activePlan.name}</span> ({billingLabel}) setup instructions for <span className="font-medium text-white">{device}</span>. Check <span className="font-medium text-amber-300">{submittedEmail}</span> within a few minutes.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedEmail(null);
                        setEmail('');
                      }}
                      className="mt-4 inline-flex min-h-[38px] items-center text-sm font-medium text-amber-400 underline underline-offset-4 transition-colors hover:text-amber-300"
                    >
                      Send to another email
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="trial-email"
                    className="block text-sm font-medium text-[#E5E7EB]"
                  >
                    Email address
                  </label>
                  <input
                    id="trial-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError('');
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'trial-email-error' : undefined}
                    className={`mt-2 block min-h-[44px] w-full rounded-md border bg-[#0A0B0E] px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#6B7280] transition-colors focus:border-amber-400 focus:outline-none ${
                      error ? 'border-red-400' : 'border-white/15'
                    }`}
                  />
                  {error && (
                    <p id="trial-email-error" className="mt-2 text-xs text-red-400">
                      {error}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="trial-plan"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Plan to preview
                    </label>
                    <select
                      id="trial-plan"
                      value={selectedPlanId}
                      onChange={(event) => onSelectPlanId(event.target.value)}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-white/15 bg-[#0A0B0E] px-3 py-2.5 text-sm text-[#F5F5F7] focus:border-amber-400 focus:outline-none"
                    >
                      {PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name} ({plan.prices[billingCycle].monthly}/mo)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-device"
                      className="block text-sm font-medium text-[#E5E7EB]"
                    >
                      Primary device
                    </label>
                    <select
                      id="trial-device"
                      value={device}
                      onChange={(event) => setDevice(event.target.value)}
                      className="mt-2 block min-h-[44px] w-full rounded-md border border-white/15 bg-[#0A0B0E] px-3 py-2.5 text-sm text-[#F5F5F7] focus:border-amber-400 focus:outline-none"
                    >
                      {DEVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-amber-400 px-5 py-3 text-sm font-semibold text-[#0A0B0E] whitespace-nowrap transition-colors duration-150 ease-settle hover:bg-amber-300"
                >
                  Send Free Trial Login
                </button>

                <p className="text-center text-xs text-[#9BA1AE]">
                  24-hour full preview · {activePlan.screens} · {billingLabel} rate locked if you continue
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
