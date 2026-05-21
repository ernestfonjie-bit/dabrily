import { useTranslations } from 'next-intl'
import { CheckCircle2 } from 'lucide-react'

export default function ProofStrip() {
  const t = useTranslations('proofStrip')
  const items: string[] = t.raw('items') as string[]
  const doubled = [...items, ...items]

  return (
    <section className="bg-bgSoft border-y border-border py-5 overflow-hidden">
      <div className="flex">
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center gap-2.5 text-textSecondary font-medium text-sm flex-shrink-0">
              <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
        <div
          className="flex items-center gap-8 animate-marquee2 whitespace-nowrap ml-8"
          aria-hidden="true"
        >
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center gap-2.5 text-textSecondary font-medium text-sm flex-shrink-0">
              <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
