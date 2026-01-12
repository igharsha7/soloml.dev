import type { Metadata } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://soloml.dev'

export const metadata: Metadata = {
  title: 'Introduction',
  description: 'Meet Harshavardhan — AI/ML Engineer & Full Stack Developer. Building intelligent systems at the intersection of AI, Cloud, and modern web technologies.',
  keywords: ['Harshavardhan', 'AI Engineer', 'ML Engineer', 'Full Stack Developer', 'portfolio', 'about'],
  openGraph: {
    title: 'Introduction — soloML',
    description: 'Meet Harshavardhan — AI/ML Engineer & Full Stack Developer building intelligent systems.',
    url: `${baseUrl}/introduction`,
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Introduction — soloML',
    description: 'Meet Harshavardhan — AI/ML Engineer & Full Stack Developer.',
  },
  alternates: {
    canonical: `${baseUrl}/introduction`,
  },
}

export default function IntroductionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
