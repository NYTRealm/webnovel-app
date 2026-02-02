import { NextResponse } from 'next/server'
import { supabaseClient } from '../../../src/lib/supabaseClient'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const q = (body.q || '').trim()
    if (!q) return NextResponse.json({ results: [] })

    // Simple ILIKE-based search for now
    const { data } = await supabaseClient
      .from('series')
      .select('id,title,description')
      .ilike('title', `%${q}%`)

    return NextResponse.json({ results: data || [] })
  } catch (err) {
    console.error('Search error', err)
    return NextResponse.json({ results: [] }, { status: 500 })
  }
}
