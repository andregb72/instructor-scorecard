import Badge from '../ui/Badge.jsx'
import { bandConfig } from '../../lib/utils.js'

export default function BandBadge({ band, className = '' }) {
  const config = bandConfig[band] || bandConfig.not_suitable
  return (
    <Badge color={config.color} background={config.bg} className={`pulse-badge ${className}`}>
      {config.label}
    </Badge>
  )
}
