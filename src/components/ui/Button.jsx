export default function Button({
  children,
  variant = 'primary',
  className = '',
  loading = false,
  disabled = false,
  ...props
}) {
  const base =
    'font-body-strong inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent'

  const variants = {
    primary:
      'bg-gb-red text-white hover:brightness-110 focus:ring-gb-red disabled:bg-gb-red/50',
    secondary:
      'border border-gb-mid bg-white/80 text-gb-navy hover:bg-white dark:border-white/12 dark:bg-white/6 dark:text-white',
    ghost:
      'text-gb-navy hover:bg-gb-navy/6 dark:text-white dark:hover:bg-white/8',
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} disabled={disabled || loading} {...props}>
      {loading ? <span className="spinner" /> : null}
      <span>{children}</span>
    </button>
  )
}
