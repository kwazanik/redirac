export function Footer() {
  return (
    <footer className="bg-[#0A0B0E] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#F5F5F7]"
          >
            KinoStream
          </a>
          <p className="mt-1.5 text-xs text-[#858B98]">
            Simple 4K IPTV streaming · Support: support@kinostream.tv
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 text-sm text-[#9BA1AE]"
        >
          <a href="#channels" className="transition-colors hover:text-[#F5F5F7]">
            Channels
          </a>
          <a href="#plans" className="transition-colors hover:text-[#F5F5F7]">
            Plans
          </a>
          <a href="#devices" className="transition-colors hover:text-[#F5F5F7]">
            Devices
          </a>
          <a href="#faq" className="transition-colors hover:text-[#F5F5F7]">
            FAQ
          </a>
        </nav>

        <p className="text-xs text-[#858B98]">
          © {new Date().getFullYear()} KinoStream. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
