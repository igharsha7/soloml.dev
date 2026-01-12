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
