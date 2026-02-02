import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-semibold">Webnovel</Link>
        <nav className="space-x-4 text-sm">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/">Browse</Link>
        </nav>
      </div>
    </header>
  )
}
