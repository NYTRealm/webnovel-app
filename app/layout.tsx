import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Webnovel',
  description: 'A lightweight webnovel platform'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white shadow-sm">
          <div className="container py-4">
            <h1 className="text-xl font-semibold">Webnovel</h1>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="border-t mt-12 py-6 text-sm text-gray-600">
          <div className="container">© {new Date().getFullYear()} Webnovel</div>
        </footer>
      </body>
    </html>
  )
}
