export default function StarInput({ error }: { error?: string }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold text-brand-dark">
        Rating <span aria-hidden="true">*</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((stars) => (
          <label
            key={stars}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-brand-dark/30 px-3 py-2 has-[:checked]:border-brand-dark has-[:checked]:bg-brand-light has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-yellow"
          >
            <input
              id={stars === 1 ? "stars" : undefined}
              type="radio"
              name="stars"
              value={stars}
              required
              aria-describedby={error ? "stars-error" : undefined}
              className="h-4 w-4 accent-brand-dark"
            />
            {stars} {stars === 1 ? "star" : "stars"}
          </label>
        ))}
      </div>
      {error && (
        <p id="stars-error" className="text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
