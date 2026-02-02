import { NextResponse } from 'next/server'
import Stripe from 'stripe'

export async function POST(req: Request) {
  const stripeSecret = process.env.STRIPE_WEBHOOK_SECRET
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2022-11-15' })

  const body = await req.text()
  const sig = req.headers.get('stripe-signature') || ''

  try {
    // If you have webhook secret configured, verify signature
    if (stripeSecret) {
      const event = stripe.webhooks.constructEvent(body, sig, stripeSecret)
      // handle the event
      console.log('Stripe event:', event.type)
    } else {
      console.warn('STRIPE_WEBHOOK_SECRET not set; skipping signature verification')
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Webhook error', err)
    return new NextResponse('Webhook error', { status: 400 })
  }
}
