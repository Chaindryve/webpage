import { BUSINESS } from "@/config/business";

export default function SiteFooter() {
  return (
    <footer className="border-t border-brand-dark/10 bg-brand-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">{BUSINESS.legalName}</h2>
          <address className="mt-3 space-y-1 text-sm leading-6 text-brand-light not-italic">
            <p>Registration number: {BUSINESS.registrationNumber}</p>
            <p>{BUSINESS.address}</p>
          </address>
        </div>

        <div className="md:text-right">
          <h2 className="text-lg font-semibold">Contact</h2>
          <div className="mt-3 space-y-1 text-sm leading-6 text-brand-light">
            <p>
              <a
                href={`mailto:${BUSINESS.supportEmail}`}
                className="underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                {BUSINESS.supportEmail}
              </a>
            </p>
            <p>
              <a
                href={`tel:${BUSINESS.supportPhone}`}
                className="underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                {BUSINESS.supportPhone}
              </a>
            </p>
          </div>
        </div>

        <nav aria-label="Legal navigation" className="md:col-span-2">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand-light">
            <li>
              <a
                href="/privacy"
                className="underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms"
                className="underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                Terms
              </a>
            </li>
            <li>
              <a
                href="/cookies"
                className="underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                Cookies
              </a>
            </li>
            <li>
              <a
                href="/accessibility"
                className="underline underline-offset-4 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                Accessibility
              </a>
            </li>
          </ul>
        </nav>

        <div className="space-y-1 text-xs leading-5 text-brand-light md:col-span-2">
          <p>App Store is a service mark of Apple Inc.</p>
          <p>
            Google Play and the Google Play logo are trademarks of Google LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
