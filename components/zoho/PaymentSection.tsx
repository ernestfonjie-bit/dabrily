'use client'

// PAYMENT STUB — hidden until NEXT_PUBLIC_PAYMENTS_ENABLED=true
// To activate: set NEXT_PUBLIC_PAYMENTS_ENABLED=true in Vercel environment variables
// Then replace ZOHO_SUBSCRIPTIONS_URL with your actual Zoho Subscriptions embed URL

const PAYMENTS_ENABLED = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === 'true'

export default function PaymentSection() {
  if (!PAYMENTS_ENABLED) return null

  return (
    <section className="mt-16 p-8 rounded-card border-2 border-primary/20 bg-bgSoft">
      <h2 className="text-2xl font-bold text-textPrimary mb-2">Choose Your Plan</h2>
      <p className="text-textSecondary mb-6">Select a service package and complete your subscription below.</p>
      <iframe
        src={process.env.ZOHO_SUBSCRIPTIONS_URL ?? ''}
        title="Dabrily Subscription Plans"
        width="100%"
        height={700}
        className="rounded-card border border-border"
      />
    </section>
  )
}
