import { STORE_LINKS } from "@/config/links";

function StoreBadgeLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      rel="noopener"
      target="_blank"
      className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-brand-dark bg-brand-dark px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
    >
      {children}
    </a>
  );
}

export default function StoreBadges() {
  const appStoreUrl = STORE_LINKS.appStore.trim();
  const googlePlayUrl = STORE_LINKS.googlePlay.trim();

  if (!appStoreUrl && !googlePlayUrl) {
    return null;
  }

  return (
    <div
      className="flex flex-wrap gap-3"
      aria-label="Download the ChainDrive app"
    >
      {appStoreUrl && (
        <StoreBadgeLink
          href={appStoreUrl}
          label="Download ChainDrive on the App Store"
        >
          Download on the App Store
        </StoreBadgeLink>
      )}
      {googlePlayUrl && (
        <StoreBadgeLink
          href={googlePlayUrl}
          label="Get ChainDrive on Google Play"
        >
          Get it on Google Play
        </StoreBadgeLink>
      )}
    </div>
  );
}
