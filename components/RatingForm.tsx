"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import StarInput from "./StarInput";

type FieldErrors = Record<string, string[]>;

export default function RatingForm() {
  const router = useRouter();
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setSubmitting(true);
    setStatus("Submitting rating.");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      stars: Number(formData.get("stars")),
      comment: String(formData.get("comment") ?? ""),
      displayName: String(formData.get("displayName") ?? ""),
      email: String(formData.get("email") ?? ""),
      referenceId: String(formData.get("referenceId") ?? ""),
      consent: formData.get("consent") === "on",
      publicConsent: formData.get("publicConsent") === "on",
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        errors?: FieldErrors;
      };

      if (!response.ok) {
        setErrors(data.errors ?? { form: ["Unable to submit your rating."] });
        setStatus("Submission failed.");
        requestAnimationFrame(() => errorSummaryRef.current?.focus());
        return;
      }

      router.push("/rate/thank-you");
    } catch {
      setErrors({ form: ["Unable to submit your rating."] });
      setStatus("Submission failed.");
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
  }

  const errorEntries = Object.entries(errors);

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-7"
      noValidate
    >
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-md border-2 border-red-700 bg-red-50 p-4 text-red-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
        >
          <h2 className="font-semibold">Please correct the following:</h2>
          <ul className="mt-2 list-disc pl-5">
            {errorEntries.map(([field, messages]) =>
              messages.map((message) => (
                <li key={`${field}-${message}`}>
                  <a
                    href={`#${field === "form" ? "rating-form" : field}`}
                    className="underline"
                  >
                    {message}
                  </a>
                </li>
              )),
            )}
          </ul>
        </div>
      )}

      <div id="rating-form">
        <StarInput error={errors.stars?.[0]} />
      </div>

      <div>
        <label
          htmlFor="comment"
          className="block text-sm font-semibold text-brand-dark"
        >
          Comment (optional)
        </label>
        <p id="comment-hint" className="mt-1 text-sm text-brand-700">
          Maximum 1000 characters. Do not include passwords, card numbers, or
          other sensitive information.
        </p>
        <textarea
          id="comment"
          name="comment"
          rows={5}
          maxLength={1000}
          aria-describedby="comment-hint"
          className="mt-2 w-full rounded-md border border-brand-dark/40 px-3 py-2"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="displayName" className="block text-sm font-semibold">
            Display name (optional)
          </label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            maxLength={80}
            className="mt-2 w-full rounded-md border border-brand-dark/40 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold">
            Email (optional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            maxLength={254}
            className="mt-2 w-full rounded-md border border-brand-dark/40 px-3 py-2"
          />
        </div>
      </div>

      <div>
        <label htmlFor="referenceId" className="block text-sm font-semibold">
          Ticket, ride, or order reference (optional)
        </label>
        <input
          id="referenceId"
          name="referenceId"
          type="text"
          maxLength={64}
          aria-describedby={
            errors.referenceId ? "referenceId-error" : undefined
          }
          className="mt-2 w-full rounded-md border border-brand-dark/40 px-3 py-2"
        />
        {errors.referenceId && (
          <p id="referenceId-error" className="mt-1 text-sm text-red-700">
            {errors.referenceId[0]}
          </p>
        )}
      </div>

      <label className="flex gap-3">
        <input
          type="checkbox"
          name="publicConsent"
          className="mt-1 h-4 w-4 accent-brand-dark"
        />
        <span className="text-sm leading-6">
          You may display my name with my rating.
        </span>
      </label>

      <label className="flex gap-3">
        <input
          type="checkbox"
          name="consent"
          required
          aria-describedby={errors.consent ? "consent-error" : undefined}
          className="mt-1 h-4 w-4 accent-brand-dark"
        />
        <span className="text-sm leading-6">
          I agree that ChainDrive may process the information I submit to review
          my feedback and improve customer service, as described in the{" "}
          <a href="/privacy" className="underline underline-offset-4">
            Privacy Policy
          </a>
          . If I provide my email, ChainDrive may contact me about this
          feedback.
        </span>
      </label>
      {errors.consent && (
        <p id="consent-error" className="text-sm font-semibold text-red-700">
          {errors.consent[0]}
        </p>
      )}

      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="min-h-11 rounded-md bg-brand-dark px-5 py-3 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow"
      >
        Submit rating
      </button>
      <p aria-live="polite" className="text-sm text-brand-700">
        {status}
      </p>
    </form>
  );
}
