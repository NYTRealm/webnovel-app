import Link from 'next/link'

export default function ChapterList({ chapters }: { chapters: { id: string; title: string }[] }) {
  return (
    <ul>
      {chapters.map((c) => (
        <li key={c.id} className="py-2">
          <Link href={`/chapter/${c.id}`} className="text-blue-600">{c.title}</Link>
        </li>
      ))}
    </ul>
  )
}
