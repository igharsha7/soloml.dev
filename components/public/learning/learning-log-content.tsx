'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { 
  Brain, 
  Globe, 
  Cloud, 
  Cpu, 
  Wrench, 
  Code, 
  BookOpen,
  ExternalLink,
  ChevronDown,
  Filter
} from 'lucide-react'
import type { LearningEntry } from '@/sanity/lib/client'

const categoryConfig: Record<string, { label: string; icon: typeof Brain; color: string }> = {
  'ai-ml': { label: 'AI/ML', icon: Brain, color: 'text-purple-500' },
  'web-dev': { label: 'Web Dev', icon: Globe, color: 'text-blue-500' },
  'devops': { label: 'DevOps', icon: Cloud, color: 'text-green-500' },
  'system-design': { label: 'System Design', icon: Cpu, color: 'text-orange-500' },
  'tools': { label: 'Tools', icon: Wrench, color: 'text-yellow-500' },
  'languages': { label: 'Languages', icon: Code, color: 'text-pink-500' },
  'other': { label: 'Other', icon: BookOpen, color: 'text-gray-500' },
}

const difficultyConfig = {
  beginner: { label: 'Beginner', color: 'bg-green-500/20 text-green-500' },
  intermediate: { label: 'Intermediate', color: 'bg-yellow-500/20 text-yellow-500' },
  advanced: { label: 'Advanced', color: 'bg-red-500/20 text-red-500' },
}

interface Props {
  entries: LearningEntry[]
}

export default function LearningLogContent({ entries }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null)

  const filteredEntries = selectedCategory 
    ? entries.filter(e => e.category === selectedCategory)
    : entries

  const categories = Object.keys(categoryConfig)

  if (entries.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <BookOpen className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No entries yet</h3>
        <p className="text-muted-foreground">
          Learning log entries will appear here once added via the CMS.
        </p>
      </div>
    )
  }

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedCategory(null)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all",
            selectedCategory === null
              ? "bg-primary text-primary-foreground"
              : "bg-muted hover:bg-muted/80"
          )}
        >
          <Filter className="w-4 h-4 inline mr-2" />
          All
        </button>
        {categories.map((cat) => {
          const config = categoryConfig[cat]
          const Icon = config.icon
          const count = entries.filter(e => e.category === cat).length
          if (count === 0) return null
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              )}
            >
              <Icon className={cn("w-4 h-4 inline mr-2", selectedCategory !== cat && config.color)} />
              {config.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-border" />

        {/* Entries */}
        <div className="space-y-6">
          {filteredEntries.map((entry, index) => {
            const config = categoryConfig[entry.category] || categoryConfig.other
            const Icon = config.icon
            const isExpanded = expandedEntry === entry._id

            return (
              <div key={entry._id} className="relative pl-12">
                {/* Timeline dot */}
                <div className={cn(
                  "absolute left-0 w-10 h-10 rounded-full border-2 border-background flex items-center justify-center",
                  "bg-card shadow-lg"
                )}>
                  <Icon className={cn("w-5 h-5", config.color)} />
                </div>

                {/* Card */}
                <div 
                  className={cn(
                    "p-5 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm",
                    "hover:border-primary/30 transition-all cursor-pointer",
                    isExpanded && "border-primary/50"
                  )}
                  onClick={() => setExpandedEntry(isExpanded ? null : entry._id)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="text-sm text-muted-foreground font-mono">
                          {format(new Date(entry.date), 'MMM dd, yyyy')}
                        </span>
                        <span className={cn(
                          "px-2 py-0.5 rounded-full text-xs font-medium",
                          config.color,
                          "bg-current/10"
                        )}>
                          {config.label}
                        </span>
                        {entry.difficulty && (
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-xs font-medium",
                            difficultyConfig[entry.difficulty].color
                          )}>
                            {difficultyConfig[entry.difficulty].label}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold">{entry.title}</h3>
                    </div>
                    <ChevronDown className={cn(
                      "w-5 h-5 text-muted-foreground transition-transform flex-shrink-0",
                      isExpanded && "rotate-180"
                    )} />
                  </div>

                  {/* Description (always visible if short, or truncated) */}
                  {entry.description && (
                    <p className={cn(
                      "mt-3 text-muted-foreground",
                      !isExpanded && "line-clamp-2"
                    )}>
                      {entry.description}
                    </p>
                  )}

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-border/50 space-y-4">
                      {/* Key Takeaways */}
                      {entry.keyTakeaways && entry.keyTakeaways.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold mb-2 text-primary">Key Takeaways</h4>
                          <ul className="space-y-1">
                            {entry.keyTakeaways.map((takeaway, i) => (
                              <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary mt-1">•</span>
                                {takeaway}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Time Spent */}
                      {entry.timeSpent && (
                        <div className="text-sm">
                          <span className="text-muted-foreground">Time spent: </span>
                          <span className="font-medium">{entry.timeSpent}</span>
                        </div>
                      )}

                      {/* Resources */}
                      {entry.resources && entry.resources.length > 0 && (
                        <div>
                          <h4 className="text-sm font-semibold mb-2 text-primary">Resources</h4>
                          <div className="flex flex-wrap gap-2">
                            {entry.resources.map((resource, i) => (
                              <a
                                key={i}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 text-sm transition-colors"
                              >
                                {resource.title}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tags */}
                      {entry.tags && entry.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-mono"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="mt-12 pt-8 border-t border-border/50">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-4 rounded-lg bg-card/50">
            <div className="text-2xl font-bold text-primary">{entries.length}</div>
            <div className="text-sm text-muted-foreground">Total Entries</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50">
            <div className="text-2xl font-bold text-purple-500">
              {entries.filter(e => e.category === 'ai-ml').length}
            </div>
            <div className="text-sm text-muted-foreground">AI/ML</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50">
            <div className="text-2xl font-bold text-blue-500">
              {entries.filter(e => e.category === 'web-dev').length}
            </div>
            <div className="text-sm text-muted-foreground">Web Dev</div>
          </div>
          <div className="p-4 rounded-lg bg-card/50">
            <div className="text-2xl font-bold text-green-500">
              {entries.filter(e => e.category === 'devops').length}
            </div>
            <div className="text-sm text-muted-foreground">DevOps</div>
          </div>
        </div>
      </div>
    </div>
  )
}
