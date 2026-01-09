# Contentlayer CMS Integration

This project uses **Contentlayer** (specifically `contentlayer2`, the actively maintained fork) as a Git-based CMS for managing content like projects, blog posts, and other structured data.

## Overview

Contentlayer transforms local MDX/Markdown files into type-safe JSON data that can be imported directly into React components. It provides:

- **Type Safety**: Auto-generated TypeScript types for all content
- **Hot Reloading**: Changes to MDX files reflect immediately in development
- **Git-Based**: All content lives in the repository, version-controlled
- **Zero API**: No external services or databases required

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        SOURCE FILES                              │
│  /content/projects/*.mdx                                         │
│  (Add more content types: /content/blog/*.mdx, etc.)            │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    CONTENTLAYER BUILD                            │
│  npx contentlayer2 build                                        │
│  (Runs automatically with Next.js via withContentlayer)         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   GENERATED OUTPUT                               │
│  /.contentlayer/generated/                                       │
│    ├── index.mjs          (exports all content)                 │
│    ├── index.d.ts         (TypeScript declarations)             │
│    ├── types.d.ts         (Content type definitions)            │
│    └── Project/           (JSON files for each document)        │
│        ├── projects__image-analyser.mdx.json                    │
│        └── projects__web-ui-detection.mdx.json                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    REACT COMPONENTS                              │
│  import { allProjects } from 'contentlayer/generated'           │
│  Projects are type-safe and ready to use                        │
└─────────────────────────────────────────────────────────────────┘
```

---

## File Structure

```
/
├── content/                          # Content source directory
│   └── projects/                     # Project documents
│       ├── image-analyser.mdx
│       ├── web-ui-detection.mdx
│       └── ...
│
├── contentlayer.config.ts            # Schema definitions
│
├── .contentlayer/                    # Generated (gitignored)
│   └── generated/
│       ├── index.mjs                 # Exports: allProjects, Project type
│       ├── index.d.ts                # TypeScript declarations
│       ├── types.d.ts                # Full type definitions
│       └── Project/                  # Individual JSON documents
│
└── components/
    └── projects-grid.tsx             # Consumes contentlayer data
```

---

## Configuration

### `contentlayer.config.ts`

Defines the **document schema** for each content type:

```typescript
import { defineDocumentType, makeSource } from "contentlayer2/source-files"

export const Project = defineDocumentType(() => ({
  name: "Project",
  filePathPattern: "projects/**/*.mdx",
  contentType: "mdx",
  fields: {
    title:       { type: "string", required: true },
    description: { type: "string", required: true },
    tags:        { type: "list", of: { type: "string" }, required: true },
    status:      { type: "enum", options: ["shipped", "in-progress", "archived"] },
    year:        { type: "string", required: true },
    stars:       { type: "number", default: 0 },
    forks:       { type: "number", default: 0 },
    url:         { type: "string", required: true },
    homepage:    { type: "string" },
    featured:    { type: "boolean", default: false },
    highlight:   { type: "boolean", default: false },
    order:       { type: "number", default: 99 },
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath.replace("projects/", ""),
    },
  },
}))

export default makeSource({
  contentDirPath: "content",
  documentTypes: [Project],
})
```

---

## Generated Types

Contentlayer generates TypeScript types automatically:

```typescript
// Auto-generated in .contentlayer/generated/types.d.ts
export type Project = {
  title: string
  description: string
  tags: string[]
  status: "shipped" | "in-progress" | "archived"
  year: string
  stars: number
  forks: number
  url: string
  homepage?: string
  featured: boolean
  highlight: boolean
  order: number
  slug: string
  body: MDX          // Compiled MDX content
  _id: string
  _raw: RawDocumentData
}
```

---

## Usage in Components

```tsx
import { allProjects, type Project } from "contentlayer/generated"

// Get all projects, sorted by order
const projects = allProjects.sort((a, b) => a.order - b.order)

// Filter by status
const shippedProjects = allProjects.filter(p => p.status === "shipped")

// Get featured projects
const featuredProjects = allProjects.filter(p => p.featured)
```

---

## MDX File Format

Each project is a `.mdx` file with YAML frontmatter:

```yaml
---
title: "Project Name"
description: "Brief description of the project"
tags:
  - TypeScript
  - AWS
  - React
status: shipped          # shipped | in-progress | archived
year: "2025"
stars: 0
forks: 0
url: "https://github.com/username/repo"
homepage: "https://live-demo.com"   # Optional
featured: true           # Shows on main page
highlight: true          # Extra prominence (FEATURED badge)
order: 1                 # Lower = shows first
---

## Optional Markdown Content

Additional content here is rendered as MDX and available in `project.body`.
Can include **rich formatting**, code blocks, images, etc.
```

---

## Commands

| Command | Description |
|---------|-------------|
| `npx contentlayer2 build` | Manually rebuild content |
| `npm run dev` | Starts Next.js with auto-rebuild |

> **Note**: With `withContentlayer()` in `next.config.mjs`, content rebuilds automatically when MDX files change during development.

---

## Adding New Content Types

To add a new content type (e.g., blog posts):

1. **Define the document type** in `contentlayer.config.ts`:

```typescript
export const BlogPost = defineDocumentType(() => ({
  name: "BlogPost",
  filePathPattern: "blog/**/*.mdx",
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    date: { type: "date", required: true },
    summary: { type: "string", required: true },
    published: { type: "boolean", default: false },
  },
}))
```

2. **Add to makeSource**:

```typescript
export default makeSource({
  contentDirPath: "content",
  documentTypes: [Project, BlogPost],  // Add new type here
})
```

3. **Create content files** in `/content/blog/`:

```
/content/blog/my-first-post.mdx
```

4. **Import in components**:

```typescript
import { allBlogPosts } from "contentlayer/generated"
```

---

## Troubleshooting

### Types not updating?
```bash
npx contentlayer2 build
```

### Import errors?
Ensure `tsconfig.json` has:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "contentlayer/generated": ["./.contentlayer/generated"]
    }
  },
  "include": [".contentlayer/generated"]
}
```

### Next.js 16 Turbopack warning?
Add to `next.config.mjs`:
```javascript
turbopack: {}
```

---

## TODO

> **Note**: Build a simple workflow or dashboard to handle updating MDX files rather than having to open code editor always. This could be:
> - A simple admin page with forms to create/edit projects
> - A CLI tool for quick edits
> - Integration with a visual editor like Notion or Obsidian
> - A webhook-based system that syncs from external sources
