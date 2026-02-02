import Link from 'next/link'

export default function SeriesCard({ title, id }: { title: string; id: string }) {
  return (
    <Link href={`/series/${id}`} className="block p-4 bg-white rounded shadow hover:shadow-md">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-500">By Author</p>
    </Link>
  )
}
