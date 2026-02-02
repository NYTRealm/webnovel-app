import { notFound } from 'next/navigation'

export default function SeriesPage({ params }: { params: { id: string } }) {
  const { id } = params
  if (!id) notFound()

  return (
    <section>
      <h1 className="text-2xl font-bold">Series: {id}</h1>
      <p className="mt-2">Series description and chapters would appear here.</p>
    </section>
  )
}
