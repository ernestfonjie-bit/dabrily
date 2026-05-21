'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimateInProps {
  children: ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'left' | 'right' | 'none'
}

export default function AnimateIn({
  children,
  delay = 0,
  className,
  direction = 'up',
}: AnimateInProps) {
  const prefersReduced = useReducedMotion()

  const initial =
    prefersReduced || direction === 'none'
      ? { opacity: 0 }
      : direction === 'left'
      ? { opacity: 0, x: -30 }
      : direction === 'right'
      ? { opacity: 0, x: 30 }
      : { opacity: 0, y: 30 }

  const animate = { opacity: 1, x: 0, y: 0 }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
