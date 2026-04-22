export default function Card({ children, className = '' }) {
  return <div className={`card-surface rounded-[28px] ${className}`}>{children}</div>
}
