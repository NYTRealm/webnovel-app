import { notFound } from 'next/navigation'

export default function ChapterPage({ params }: { params: { id: string } }) {
  const { id } = params
  if (!id) notFound()

  return (
    <article>
      <h1 className="text-2xl font-bold">Chapter: {id}</h1>
      <div className="mt-4 bg-white p-6 rounded shadow">Chapter content goes here.</div>
    </article>
  )
}
