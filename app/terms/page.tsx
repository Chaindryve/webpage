import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function TermsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-16 sm:px-8"
      >
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-brand-dark">Terms of Use</h1>
          <p className="mt-3 text-sm text-brand-700">
            Last updated: 10 December 2026
          </p>
          <p className="mt-8 leading-7 text-brand-700">
            These Terms of Use are an agreement between you and Chaindrive, a
            business registered in Nigeria under RC 9182685
            (&quot;Chaindrive&quot;, &quot;we&quot;, &quot;us&quot;), for your
            use of the ChainDrive app. By creating an account or using the app,
            you agree to these terms. If you do not agree, do not use the
            service.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            1. Who can use ChainDrive
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            You must be at least 18 and legally capable of entering a binding
            agreement. Keep your account information accurate, protect your
            login credentials, and promptly tell us if you suspect someone else
            is using your account.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">2. What we do</h2>
          <p className="mt-4 leading-7 text-brand-700">
            ChainDrive provides a technology platform that connects riders with
            independent drivers. Except where applicable law provides otherwise,
            Chaindrive is not the transport provider for a ride and does not
            employ drivers. Drivers are responsible for their vehicle, required
            licences and permits, insurance, taxes, and safe and lawful driving.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">3. Riders</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-brand-700">
            <li>
              The app shows an estimated or quoted fare before you request a
              trip. Review the fare and payment method shown in the app before
              confirming.
            </li>
            <li>
              Pay using the methods the app makes available for that trip.
              Wallet rides require sufficient available balance. If cash is
              offered, pay the driver directly as shown in the app.
            </li>
            <li>
              Cancellation and any applicable fee are governed by the
              information shown in the app when you request or cancel the trip.
            </li>
            <li>
              Treat drivers respectfully, follow safety instructions, wear a
              seatbelt, and do not damage or misuse the vehicle.
            </li>
          </ul>

          <h2 className="mt-10 text-2xl font-semibold">4. Drivers</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-brand-700">
            <li>
              To drive, you must pass our verification and maintain a valid
              driver&apos;s licence, vehicle documents, and any licences,
              permits, and insurance required by applicable Nigerian and state
              law. We may reject, suspend, or remove a driver for safety,
              verification, legal, or terms-related reasons.
            </li>
            <li>
              The platform commission and your earnings share are shown in the
              app and may change with notice. Earnings are credited to your
              ChainDrive wallet, subject to applicable adjustments and review.
            </li>
            <li>
              For cash trips offered in the app, collect the fare from the
              rider; the app may debit the applicable platform commission from
              your wallet.
            </li>
            <li>
              Follow traffic laws, never drive while impaired, keep your
              documents up to date, and do not falsify trips or payment records.
            </li>
          </ul>

          <h2 className="mt-10 text-2xl font-semibold">
            5. Wallet and payments
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            Top-ups and driver withdrawals are processed through Paystack and
            relevant financial institutions. Wallet balances are an in-app
            payment balance, not a bank deposit, and do not earn interest.
            Refunds are handled in accordance with applicable law and the
            circumstances of the trip or payment. Drivers are responsible for
            providing accurate payout bank details.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            6. Ratings and conduct
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            Riders and drivers rate each other. You must not harass,
            discriminate against, threaten or defraud anyone, misuse the app, or
            try to cheat fares or promotions. We may suspend or close accounts
            for this, for fake or duplicate accounts, or to protect safety.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">7. Safety</h2>
          <p className="mt-4 leading-7 text-brand-700">
            If you are in immediate danger, contact local emergency services
            first. Report incidents to us through the Support screen so we can
            review them.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">8. Your data</h2>
          <p className="mt-4 leading-7 text-brand-700">
            How we handle your data is explained in our{" "}
            <a href="/privacy" className="underline">
              Privacy Policy
            </a>
            . You can delete your account at any time.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            9. Disclaimers and limits
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            The app is provided on an &quot;as available&quot; basis. We do not
            guarantee that a driver will always be available or that the app
            will be uninterrupted or error-free. Nothing in these terms excludes
            or limits a right, remedy, or liability that cannot lawfully be
            excluded or limited under Nigerian law. To the extent permitted by
            law, we are not responsible for losses caused by events outside our
            reasonable control or by a user&apos;s breach of these terms.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            10. Ending your account
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            You can stop using ChainDrive at any time and request account
            deletion through Account in the app, subject to any active trip,
            pending withdrawal, or wallet balance or debt. We can suspend or
            close your account if you break these terms or where needed to
            protect users, comply with law, or address a security risk.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">11. Changes</h2>
          <p className="mt-4 leading-7 text-brand-700">
            We may update these terms to reflect changes to the service or
            applicable law. We will update the date above and give notice of
            material changes through the app or another appropriate channel.
            Where the law requires renewed agreement, we will ask you to accept
            the updated terms.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">12. Law and disputes</h2>
          <p className="mt-4 leading-7 text-brand-700">
            These terms are governed by the laws of the Federal Republic of
            Nigeria. The parties will first try in good faith to resolve a
            dispute by contacting us. If it cannot be resolved, it may be
            brought before a court of competent jurisdiction in Nigeria. This
            clause does not restrict any consumer right or remedy available
            under applicable law.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">13. Contact</h2>
          <p className="mt-4 leading-7 text-brand-700">
            Chaindrive (RC 9182685) · support@chaindrive.app
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
