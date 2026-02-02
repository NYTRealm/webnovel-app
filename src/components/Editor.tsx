use client

import React from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

export default function Editor({ content }: { content?: string }) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: content ?? '<p>Start writing...</p>'
  })

  return (
    <div className="prose">
      <EditorContent editor={editor} />
    </div>
  )
}
