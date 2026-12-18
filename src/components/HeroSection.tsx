import { useState } from 'react';
import { ArrowRight, Tv } from 'lucide-react';
import { HERO_IMAGE, HERO_SPECS } from '../data/catalog';

interface HeroSectionProps {
  onStartTrial: () => void;
}

export function HeroSection({ onStartTrial }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="relative border-b border-white/10">
      <div className="relative isolate overflow-hidden">
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Minimalist dark living room with a wall-mounted 4K OLED television showing an aerial fjord landscape"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
          />
        ) : (
          <div className="absolute inset-0 -z-20 flex items-center justify-end bg-gradient-to-br from-[#0A0B0E] via-[#13161E] to-[#1D1B18] pr-16">
            <Tv className="h-24 w-24 text-white/10" aria-hidden="true" />
          </div>
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A0B0E] via-[#0A0B0E]/82 to-[#0A0B0E]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0A0B0E] via-transparent to-[#0A0B0E]/40"
        />

        <div className="mx-auto flex min-h-[540px] max-w-6xl items-center px-5 py-20 sm:px-8 lg:min-h-[600px] lg:py-28">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-amber-400">
              Live TV, sports, and cinema
            </p>
            <h1 className="mt-4 text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F5F5F7] [text-wrap:balance]">
              One clean stream for every screen at home.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#C4C9D4] sm:text-lg">
              Stream 14,000+ live channels and 45,000+ movies in sharp 4K HDR. Simple M3U and Xtream setup on smart TVs, Firestick, phones, and laptops.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartTrial}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-amber-400 px-6 py-3 text-sm font-semibold text-[#0A0B0E] whitespace-nowrap shrink-0 transition-colors duration-150 ease-settle hover:bg-amber-300"
              >
                Start 24-Hour Free Trial
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#plans"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#E5E7EB] whitespace-nowrap shrink-0 underline decoration-white/30 underline-offset-8 transition-colors duration-150 hover:text-white hover:decoration-amber-400"
              >
                View pricing plans
              </a>
            </div>

            <p className="mt-6 text-xs text-[#9BA1AE]">
              No credit card required · Instant email login · Cancel anytime
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#0E1015]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          {HERO_SPECS.map((spec, index) => (
            <div
              key={spec.label}
              className={`px-5 py-7 sm:px-8 ${
                index >= 2 ? 'border-t border-white/10 sm:border-t-0' : ''
              } ${index === 2 ? 'border-l-0 sm:border-l' : ''}`}
            >
              <p className="font-mono text-2xl font-medium tracking-tight text-[#F5F5F7] tabular-nums sm:text-[1.75rem]">
                {spec.value}
              </p>
              <p className="mt-1.5 text-sm text-[#9BA1AE]">{spec.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
