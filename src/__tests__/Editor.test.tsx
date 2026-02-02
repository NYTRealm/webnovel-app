import { render, screen } from '@testing-library/react'
import Editor from '../components/Editor'

jest.mock('@tiptap/react', () => ({
  useEditor: () => ({
    commands: {},
    getHTML: () => '<p>mock</p>'
  }),
  EditorContent: ({}) => <div>Editor Mock</div>
}))

test('renders editor placeholder', () => {
  render(<Editor />)
  expect(screen.getByText(/Editor Mock/i)).toBeInTheDocument()
})
