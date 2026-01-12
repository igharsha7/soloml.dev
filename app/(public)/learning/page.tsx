import { Suspense } from 'react'
import { getLearningEntries } from '@/sanity/lib/client'
import LearningLogContent from '@/components/public/learning/learning-log-content'
import type { Metadata } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://soloml.dev'

export const metadata: Metadata = {
  title: 'Learning Log',
  description: "Follow Harshavardhan's learning journey - an append-only log of new skills, technologies, and insights in AI/ML, web development, and more.",
  keywords: ['learning', 'AI/ML', 'web development', 'programming', 'technology', 'skills', 'blog'],
  openGraph: {
    title: 'Learning Log — soloML',
    description: "Follow Harshavardhan's learning journey - insights in AI/ML, web development, and more.",
    url: `${baseUrl}/learning`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Learning Log — soloML',
    description: "Follow Harshavardhan's learning journey in AI/ML and web development.",
  },
  alternates: {
    canonical: `${baseUrl}/learning`,
  },
}

// Revalidate every hour (or use on-demand with Sanity webhook)
export const revalidate = 3600

async function LearningEntries() {
  const entries = await getLearningEntries()
  return <LearningLogContent entries={entries} />
}

export default function LearningLogPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 pt-28 sm:pt-32 pb-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Updated every 2 days
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Learning Log
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An append-only chronicle of my learning journey. New entries every 2 days 
            covering AI/ML, web development, system design, and everything in between.
          </p>
        </div>
      </section>

      {/* Entries */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="mx-auto max-w-4xl">
          <Suspense fallback={<LoadingSkeleton />}>
            <LearningEntries />
          </Suspense>
        </div>
      </section>
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-6 rounded-xl border border-border/50 bg-card/50 animate-pulse">
          <div className="h-6 w-48 bg-muted rounded mb-3" />
          <div className="h-4 w-full bg-muted rounded mb-2" />
          <div className="h-4 w-2/3 bg-muted rounded" />
        </div>
      ))}
    </div>
  )
}
