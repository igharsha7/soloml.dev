import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'soloML Studio',
  description: 'Content management studio for soloML portfolio',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
