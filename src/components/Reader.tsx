export default function Reader({ content }: { content: string }) {
  return (
    <article className="prose max-w-none">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  )
}
