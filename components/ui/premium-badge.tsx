import { Crown } from 'lucide-react'
import { Badge } from './badge'

export function PremiumBadge() {
  return (
    <Badge variant="premium" className="gap-1">
      <Crown size={12} />
      Premium
    </Badge>
  )
}
