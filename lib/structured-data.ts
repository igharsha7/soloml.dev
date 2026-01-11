import type { BlogPost } from './blog-data'

export function generateBlogPostStructuredData(post: BlogPost, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${url}/og-images/${post.slug}.png`,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: 'https://github.com/igharsha7',
    },
    publisher: {
      '@type': 'Person',
      name: 'Harshavardhan',
      url: 'https://github.com/igharsha7',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${url}/blog/${post.slug}`,
    },
    articleSection: post.category,
    keywords: post.tags.join(', '),
    timeRequired: post.readTime,
  }
}

export function generateWebsiteStructuredData(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'soloML',
    description: "Harshavardhan's Digital Workspace - AI/ML Engineer & Full Stack Developer building intelligent systems.",
    url: url,
    author: {
      '@type': 'Person',
      name: 'Harshavardhan',
      url: 'https://github.com/igharsha7',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${url}/blog?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function generatePersonStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Harshavardhan',
    url: 'https://github.com/igharsha7',
    image: '/developer-portrait.png',
    sameAs: [
      'https://github.com/igharsha7',
      'https://x.com/LUCIFER007YT',
      'https://www.linkedin.com/in/igharsha7/',
    ],
    jobTitle: 'AI/ML Engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'soloML',
    },
  }
}

export function generateBreadcrumbStructuredData(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
