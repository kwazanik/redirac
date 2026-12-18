import { Check } from 'lucide-react';
import {
  BILLING_OPTIONS,
  PLANS,
  type BillingCycle,
  type PlanItem,
} from '../data/catalog';

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onBillingChange: (cycle: BillingCycle) => void;
  selectedPlanId: string;
  onSelectPlan: (plan: PlanItem) => void;
}

export function PricingSection({
  billingCycle,
  onBillingChange,
  selectedPlanId,
  onSelectPlan,
}: PricingSectionProps) {
  return (
    <section id="plans" className="border-b border-white/10 bg-[#0D0F14] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#F5F5F7] [text-wrap:balance]">
              Simple pricing, no hidden contracts
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BA1AE]">
              Every plan unlocks the full channel lineup and on-demand catalog. Choose how many screens you need at once.
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label="Billing duration"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#12141A] p-1"
          >
            {BILLING_OPTIONS.map((option) => {
              const isSelected = billingCycle === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onBillingChange(option.id)}
                  className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ease-settle ${
                    isSelected
                      ? 'bg-amber-400 text-[#0A0B0E]'
                      : 'text-[#A8AEBC] hover:text-[#F5F5F7]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const pricing = plan.prices[billingCycle];
            const isSelected = selectedPlanId === plan.id;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-7 transition-colors duration-150 ${
                  plan.popular
                    ? 'border-amber-400/50 bg-[#151821]'
                    : 'border-white/10 bg-[#12141A]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold text-[#F5F5F7]">{plan.name}</h3>
                    {plan.popular && (
                      <span className="text-xs font-medium text-amber-400">
                        Most chosen
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#9BA1AE]">
                    {plan.summary}
                  </p>

                  <div className="mt-6 border-y border-white/10 py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-4xl font-semibold tracking-tight text-[#F5F5F7] tabular-nums">
                        {pricing.monthly}
                      </span>
                      <span className="text-sm text-[#9BA1AE]">/ month</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#9BA1AE]">
                      <span>{pricing.total}</span>
                      {pricing.saving && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-medium text-amber-400">{pricing.saving}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <p className="mt-5 text-xs font-medium text-[#D6DAE2]">
                    {plan.screens} <span aria-hidden="true" className="text-[#6B7280]">·</span> {plan.quality}
                  </p>

                  <ul className="mt-4 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[#B8BEC9]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan)}
                  className={`mt-8 flex min-h-[44px] w-full items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ease-settle ${
                    plan.popular || isSelected
                      ? 'bg-amber-400 text-[#0A0B0E] hover:bg-amber-300'
                      : 'border border-white/20 bg-transparent text-[#F5F5F7] hover:border-white/40 hover:bg-white/5'
                  }`}
                >
                  {isSelected ? `Selected — Start ${plan.name} Trial` : `Choose ${plan.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
