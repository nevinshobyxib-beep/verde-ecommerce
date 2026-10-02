const Footer = () => {
  return (
    <footer className="border-t border-[#183C2B]/10 px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
           <div className="flex items-center gap-4">
  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#183C2B]/30 bg-[#F3F0DF]/40 p-1">
    <img
      src="/products/verde-logo.png"
      alt="VERDE"
      className="h-full w-full rounded-full object-cover"
    />
  </div>

  <h2 className="text-3xl font-semibold tracking-[-0.05em]">
    VERDE
  </h2>
</div>

            <p className="mt-4 max-w-sm text-sm leading-6 text-[#183C2B]/60 ">
              Objects for a slower everyday.
            </p>
          </div>

          {/* Explore */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
              Explore
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a
                href="/products"
                className="transition hover:text-[#183C2B]/60"
              >
                Shop
              </a>

              <a
                href="/collections"
                className="transition hover:text-[#183C2B]/60"
              >
                Collections
              </a>

              <a
                href="/about"
                className="transition hover:text-[#183C2B]/60"
              >
                About
              </a>

              <a
                href="/journal"
                className="transition hover:text-[#183C2B]/60"
              >
                Journal
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/50">
              Connect
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <a
                href="#"
                className="transition hover:text-[#183C2B]/60"
              >
                Instagram
              </a>

              <a
                href="#"
                className="transition hover:text-[#183C2B]/60"
              >
                Pinterest
              </a>

              <a
                href="mailto:hello@verde.com"
                className="transition hover:text-[#183C2B]/60"
              >
                Email
              </a>

              <a
                href="/contact"
                className="transition hover:text-[#183C2B]/60"
              >
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col gap-3 border-t border-[#183C2B]/10 pt-6 text-xs text-[#183C2B]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 VERDE</p>

          <p>Made for slower everyday rituals.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;