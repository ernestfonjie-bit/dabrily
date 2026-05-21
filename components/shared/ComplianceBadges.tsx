import { useTranslations } from 'next-intl'
import { ShieldCheck } from 'lucide-react'

interface ComplianceBadgesProps {
  className?: string
}

export default function ComplianceBadges({ className }: ComplianceBadgesProps) {
  const t = useTranslations('compliance')

  const badges = [
    t('pipeda'),
    t('law25'),
    t('casl'),
    t('phipa'),
  ]

  return (
    <div className={`flex flex-wrap gap-2 ${className ?? ''}`}>
      {badges.map(badge => (
        <span
          key={badge}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-pill bg-bgSoft text-primary text-xs font-semibold border border-primary/20"
        >
          <ShieldCheck size={12} />
          {badge}
        </span>
      ))}
    </div>
  )
}
