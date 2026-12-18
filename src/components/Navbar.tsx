import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onStartTrial: () => void;
}

const NAV_LINKS = [
  { href: '#channels', label: 'Channels' },
  { href: '#plans', label: 'Plans' },
  { href: '#devices', label: 'Devices' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ onStartTrial }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#F5F5F7] whitespace-nowrap shrink-0"
        >
          KinoStream
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm font-medium text-[#A8AEBC] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F5F7] hover:underline hover:underline-offset-8 hover:decoration-amber-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartTrial}
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-[#0A0B0E] whitespace-nowrap shrink-0 transition-colors duration-150 ease-settle hover:bg-amber-300 md:inline-flex"
          >
            Start Free Trial
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 text-[#F5F5F7] transition-colors duration-150 hover:bg-white/5 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0A0B0E] px-5 py-5 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#D6DAE2] transition-colors hover:text-[#F5F5F7]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onStartTrial();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-amber-400 px-4 py-2.5 text-sm font-semibold text-[#0A0B0E] transition-colors hover:bg-amber-300"
            >
              Start Free Trial
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
