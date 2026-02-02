import { NextResponse } from 'next/server'
import { supabaseClient } from '../../../src/lib/supabaseClient'

export async function GET() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // Return a simple sample RSS feed when Supabase is not configured
      const sample = `<?xml version="1.0" encoding="UTF-8"?>
        <rss version="2.0"><channel><title>Webnovel Sample Feed</title><link>${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}</link><description>Sample feed</description>
        <item><title>Sample Chapter</title><link>${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/chapter/sample</link><pubDate>${new Date().toUTCString()}</pubDate></item>
        </channel></rss>`
      return new NextResponse(sample, { headers: { 'Content-Type': 'application/rss+xml' } })
    }

    const { data: chapters } = await supabaseClient.rpc('get_recent_chapters')

    if (!chapters) {
      // Fallback simple feed
      const fallback = `<?xml version="1.0" encoding="UTF-8"?>
        <rss version="2.0"><channel><title>Webnovel Feed</title><link>${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}</link><description>No content yet</description></channel></rss>`
      return new NextResponse(fallback, { headers: { 'Content-Type': 'application/rss+xml' } })
    }

    let items = ''
    for (const c of chapters) {
      items += `<item><title>${escapeXml(c.title)}</title><link>${process.env.NEXT_PUBLIC_APP_URL}/chapter/${c.id}</link><pubDate>${new Date(c.created_at).toUTCString()}</pubDate><description>${escapeXml(c.content || '')}</description></item>`
    }

    const feed = `<?xml version="1.0" encoding="UTF-8"?>
      <rss version="2.0"><channel><title>Webnovel Feed</title><link>${process.env.NEXT_PUBLIC_APP_URL}</link><description>Latest chapters</description>${items}</channel></rss>`

    return new NextResponse(feed, { headers: { 'Content-Type': 'application/rss+xml' } })
  } catch (err) {
    console.error('RSS error', err)
    return new NextResponse('Error generating feed', { status: 500 })
  }
}

function escapeXml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
