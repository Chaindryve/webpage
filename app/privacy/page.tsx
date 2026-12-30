import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function PrivacyPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 px-5 py-16 sm:px-8"
      >
        <article className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-brand-dark">Privacy Policy</h1>
          <p className="mt-3 text-sm text-brand-700">
            Last updated: 10 December 2026
          </p>
          <p className="mt-8 leading-7 text-brand-700">
            Chaindrive is a ride-hailing platform operated by Chaindrive, a
            business registered in Nigeria under RC 9182685
            (&quot;Chaindrive&quot;, &quot;we&quot;, &quot;us&quot;). We connect
            riders with independent drivers through our app. This policy
            explains what personal data we collect, why we use it, who we share
            it with, how long we keep it, and the choices you have. We process
            personal data under the Nigeria Data Protection Act 2023 (NDPA) and
            other applicable law. Where a use requires your consent, we will ask
            for it separately.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            1. Who is responsible for your data
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            Chaindrive (RC 9182685) is responsible for personal data processed
            through ChainDrive. Contact us at support@chaindrive.app.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">2. What we collect</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-brand-700">
            <li>
              Name, phone number, email address, and password hash when you
              create or manage an account.
            </li>
            <li>
              Location, including pickup and drop-off points and permitted
              current location; drivers&apos; precise location while online.
            </li>
            <li>
              Trip history, pickup and drop-off details, fares, payment status,
              cancellations, and ratings.
            </li>
            <li>
              Wallet balances and transaction records. Paystack handles payment
              card details for top-ups; ChainDrive does not receive or store
              full card numbers.
            </li>
            <li>
              For drivers: licence and expiry details, vehicle information,
              submitted document images, verification status, and payout bank
              details.
            </li>
            <li>
              Device and app information, push-notification tokens, and
              technical or diagnostic logs.
            </li>
            <li>
              Support requests, safety reports, and information you provide
              about a dispute.
            </li>
          </ul>

          <h2 className="mt-10 text-2xl font-semibold">3. Why we use it</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-brand-700">
            <li>
              To provide account access, ride matching, live trip tracking, fare
              calculation, wallet payments, and driver payouts.
            </li>
            <li>
              To verify driver eligibility, keep the platform safe, prevent
              fraud, and investigate reports or disputes.
            </li>
            <li>
              To send essential ride, payment, safety, and account messages.
            </li>
            <li>
              To comply with legal obligations and protect or exercise legal
              rights.
            </li>
            <li>
              To maintain and improve the app using technical and service-usage
              information.
            </li>
          </ul>
          <p className="mt-4 leading-7 text-brand-700">
            We rely on the lawful bases applicable to each use, including
            performing our agreement with you, complying with legal obligations,
            our legitimate interests in operating a safe and reliable service,
            and your consent where required. We do not sell your personal data
            or use it for third-party advertising.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            4. Who we share it with
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-brand-700">
            <li>
              The other person on your trip receives the trip and contact
              details needed to arrange and complete that trip.
            </li>
            <li>
              Paystack and relevant financial institutions receive information
              needed to process top-ups or driver withdrawals.
            </li>
            <li>
              Hosting, database, file-storage, push-notification, map, search,
              and routing providers process information needed to operate the
              app.
            </li>
            <li>
              Authorities, advisers, and other parties when required by law, to
              protect safety, or to establish, exercise, or defend legal claims.
            </li>
          </ul>
          <p className="mt-4 leading-7 text-brand-700">
            Some service providers may process personal data outside Nigeria.
            Where this occurs, we apply the transfer requirements and safeguards
            required by the NDPA.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            5. Background location
          </h2>
          <p className="mt-4 leading-7 text-brand-700">
            Drivers who go online must allow background location so nearby ride
            requests can be sent and riders can see the matched driver
            approaching. Location is collected while the driver is online,
            including when the app is closed or the screen is off; going offline
            stops background tracking. Riders&apos; location is used for ride
            features while they use the app. You can manage location permission
            in your device settings, but turning it off may prevent some
            features from working.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">
            6. How long we keep it
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-brand-700">
            <li>
              Account and profile information is kept while your account is
              active.
            </li>
            <li>
              On deletion, we remove or anonymise profile identifiers, driver
              documents, payout bank details, push tokens, and saved trip
              addresses where our systems allow.
            </li>
            <li>
              Limited trip, wallet, payout, and dispute records are retained for
              legal, accounting, safety, fraud-prevention, and
              dispute-resolution purposes for as long as reasonably necessary or
              legally required.
            </li>
            <li>
              Data in routine backups is removed as those backups are rotated.
            </li>
          </ul>

          <h2 className="mt-10 text-2xl font-semibold">7. Your rights</h2>
          <p className="mt-4 leading-7 text-brand-700">
            Subject to the NDPA, you may request access to or
            correction/deletion of your personal data, object to or seek
            restriction of certain processing, request portability where
            applicable, and withdraw consent where processing relies on consent.
            You can request account deletion in the app. To exercise another
            right, contact support@chaindrive.app. You may also lodge a
            complaint with the Nigeria Data Protection Commission.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">8. Security</h2>
          <p className="mt-4 leading-7 text-brand-700">
            We use technical and organisational measures intended to protect
            personal data, including password hashing, access restrictions, and
            controlled access to driver documents. No online service can
            guarantee perfect security, so please use a strong, unique password
            and contact us promptly if you suspect unauthorised account access.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">9. Children</h2>
          <p className="mt-4 leading-7 text-brand-700">
            ChainDrive is for people aged 18 and over. We do not knowingly
            collect data from children. If you believe a child has an account,
            contact us and we will remove it.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">10. Changes</h2>
          <p className="mt-4 leading-7 text-brand-700">
            If we change this policy in a meaningful way, we will update the
            date above and tell you in the app.
          </p>

          <h2 className="mt-10 text-2xl font-semibold">11. Contact</h2>
          <p className="mt-4 leading-7 text-brand-700">
            Chaindrive (RC 9182685) · support@chaindrive.app
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
