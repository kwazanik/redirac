import { useState } from 'react';
import { MonitorPlay } from 'lucide-react';
import { DEVICES, DEVICES_IMAGE } from '../data/catalog';

export function DevicesSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="devices" className="border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#F5F5F7] [text-wrap:balance]">
              Ready on the devices you already own
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-[#9BA1AE]">
              No proprietary box to buy. Log in with your Xtream Codes username or M3U playlist URL and start watching in under three minutes.
            </p>
          </div>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {DEVICES.map((device) => (
              <div
                key={device.id}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
              >
                <div className="max-w-sm">
                  <h3 className="text-base font-semibold text-[#F5F5F7]">
                    {device.platform}
                  </h3>
                  <p className="mt-1 text-sm text-[#9BA1AE]">{device.details}</p>
                </div>
                <span className="font-mono text-xs text-amber-400 tabular-nums whitespace-nowrap shrink-0">
                  {device.setupTime}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#12141A] aspect-[16/10] lg:aspect-auto lg:h-full">
          {!imgFailed ? (
            <img
              src={DEVICES_IMAGE}
              alt="Matte black tablet, smartphone, and minimal anodized TV remote resting on a dark basalt table"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#161922] to-[#0E1015] p-8 text-center">
              <MonitorPlay className="h-10 w-10 text-white/25" aria-hidden="true" />
              <p className="text-sm text-[#9BA1AE]">TV, Tablet, Phone &amp; Desktop</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
