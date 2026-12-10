/** Shared form styling so every form on the site looks the same. */

export const inputClass =
  "w-full rounded-xl border border-cocoa-900/15 bg-cream-50 px-4 py-3 text-base text-cocoa-900 sm:text-[15px] placeholder:text-cocoa-500/60 transition-colors outline-none hover:border-cocoa-900/30 focus:border-copper-500 focus:ring-3 focus:ring-copper-500/15"

export function Field({
  label,
  htmlFor,
  hint,
  optional,
  children,
  className = "",
}: {
  label: string
  htmlFor: string
  hint?: string
  optional?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-baseline justify-between text-sm font-semibold text-cocoa-900"
      >
        {label}
        {optional && (
          <span className="text-xs font-normal text-cocoa-500">Optional</span>
        )}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-cocoa-500">{hint}</p>}
    </div>
  )
}
