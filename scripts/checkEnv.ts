const required = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
  'STRIPE_SECRET_KEY',
  'NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY'
]

const missing = required.filter((k) => !process.env[k])
if (missing.length) {
  console.error('Missing environment variables:', missing.join(', '))
  process.exit(1)
}
console.log('All required environment variables are set')
