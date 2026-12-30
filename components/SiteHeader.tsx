import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-brand-dark/10 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          aria-label="ChainDrive home"
          className="inline-flex rounded-md focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
        >
          <Image
            src="/images/chaindrive-logo.png"
            alt="ChainDrive logo"
            width={1277}
            height={1232}
            className="h-12 w-auto"
            priority
          />
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-5 text-sm font-semibold sm:gap-8">
            <li>
              <a
                href="#how-it-works"
                className="rounded-sm text-brand-dark underline-offset-4 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                How it works
              </a>
            </li>
            <li className="hidden sm:block">
              <a
                href="#get-started"
                className="rounded-sm text-brand-dark underline-offset-4 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                Riders &amp; drivers
              </a>
            </li>
            <li>
              <a
                href="/rate"
                className="rounded-sm text-brand-dark underline-offset-4 hover:underline focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
              >
                Rate us
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
