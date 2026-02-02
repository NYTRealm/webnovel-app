import { createClient } from '@supabase/supabase-js'

async function main(){
  const url = process.env.SUPABASE_URL || ''
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  if(!url || !key){
    console.error('Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in environment')
    process.exit(1)
  }

  const supabase = createClient(url, key)

  // Create sample author
  const { data: author } = await supabase.from('authors').insert({ name: 'Sample Author' }).select().single()

  // Create sample series
  const { data: series } = await supabase.from('series').insert({ title: 'Sample Series', description: 'A sample series.', author_id: author.id }).select().single()

  // Create sample chapters
  await supabase.from('chapters').insert([
    { series_id: series.id, title: 'Chapter 1', content: '<p>Hello world</p>', number: 1 },
    { series_id: series.id, title: 'Chapter 2', content: '<p>Another chapter</p>', number: 2 }
  ])

  console.log('Seed completed')
}

main().catch((e)=>{ console.error(e); process.exit(1) })
