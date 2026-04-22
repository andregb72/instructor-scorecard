export default function Badge({ children, color = 'var(--gb-red)', background = 'rgba(200,16,46,0.12)', className = '' }) {
  return (
    <span
      className={`font-body-strong inline-flex items-center rounded-full px-4 py-2 text-sm ${className}`}
      style={{ color, background }}
    >
      {children}
    </span>
  )
}
