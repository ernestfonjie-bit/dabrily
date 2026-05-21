import { cn } from '@/lib/utils'
import { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  asChild?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-btn transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none'

  const variants = {
    primary:
      'bg-primary text-white shadow-btn hover:bg-blue-600 hover:shadow-card-hover active:scale-[0.98] relative overflow-hidden before:absolute before:inset-0 before:bg-shimmer before:bg-[length:200%_100%] before:opacity-0 hover:before:opacity-100 before:transition-opacity',
    secondary:
      'bg-secondary text-white shadow-[0_4px_16px_rgba(255,92,53,0.3)] hover:bg-orange-500 active:scale-[0.98]',
    ghost:
      'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white active:scale-[0.98]',
    outline:
      'bg-transparent text-textPrimary border-2 border-border hover:border-primary hover:text-primary active:scale-[0.98]',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-2.5',
  }

  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}
