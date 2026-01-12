import { createClient } from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01'

// Only create client if projectId is configured
export const client = projectId 
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: process.env.NODE_ENV === 'production',
    })
  : null

// Type definitions
export interface LearningEntry {
  _id: string
  _createdAt: string
  title: string
  date: string
  description?: string
  category: 'ai-ml' | 'web-dev' | 'devops' | 'system-design' | 'tools' | 'languages' | 'other'
  tags?: string[]
  resources?: { title: string; url: string }[]
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  timeSpent?: string
  keyTakeaways?: string[]
}

// GROQ Queries
export const learningEntriesQuery = `*[_type == "learningEntry"] | order(date desc) {
  _id,
  _createdAt,
  title,
  date,
  description,
  category,
  tags,
  resources,
  difficulty,
  timeSpent,
  keyTakeaways
}`

export const learningEntriesByCategoryQuery = `*[_type == "learningEntry" && category == $category] | order(date desc) {
  _id,
  _createdAt,
  title,
  date,
  description,
  category,
  tags,
  resources,
  difficulty,
  timeSpent,
  keyTakeaways
}`

// Fetch functions - return empty array if client not configured
export async function getLearningEntries(): Promise<LearningEntry[]> {
  if (!client) return []
  return client.fetch(learningEntriesQuery)
}

export async function getLearningEntriesByCategory(category: string): Promise<LearningEntry[]> {
  if (!client) return []
  return client.fetch(learningEntriesByCategoryQuery, { category })
}
