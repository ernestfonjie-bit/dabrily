'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-3">
      {items.map((item, i) => (
        <Accordion.Item
          key={i}
          value={`item-${i}`}
          className="bg-white rounded-card border border-border overflow-hidden group data-[state=open]:border-primary/30 transition-colors duration-200"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex items-center justify-between w-full px-6 py-5 text-left font-semibold text-textPrimary hover:text-primary transition-colors duration-200 group-data-[state=open]:text-primary">
              <span className="pr-4">{item.question}</span>
              <ChevronDown
                size={18}
                className="flex-shrink-0 text-textTertiary transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-primary"
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=open]:animate-[accordion-down_0.2s_ease-out] data-[state=closed]:animate-[accordion-up_0.2s_ease-out]">
            <p className="px-6 pb-6 text-textSecondary leading-relaxed">{item.answer}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
