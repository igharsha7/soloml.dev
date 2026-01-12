import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'learningEntry',
  title: 'Learning Entry',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'What I Learned',
      type: 'string',
      description: 'Brief title of what you learned (e.g., "RAG with LangChain")',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Detailed description of what you learned',
      rows: 4,
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'AI/ML', value: 'ai-ml' },
          { title: 'Web Development', value: 'web-dev' },
          { title: 'DevOps & Cloud', value: 'devops' },
          { title: 'System Design', value: 'system-design' },
          { title: 'Tools & Libraries', value: 'tools' },
          { title: 'Languages', value: 'languages' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'Add relevant tags (e.g., Python, LLM, React)',
    }),
    defineField({
      name: 'resources',
      title: 'Resources',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Link Title' },
            { name: 'url', type: 'url', title: 'URL' },
          ],
        },
      ],
      description: 'Links to resources, tutorials, or documentation',
    }),
    defineField({
      name: 'difficulty',
      title: 'Difficulty',
      type: 'string',
      options: {
        list: [
          { title: '🟢 Beginner', value: 'beginner' },
          { title: '🟡 Intermediate', value: 'intermediate' },
          { title: '🔴 Advanced', value: 'advanced' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'timeSpent',
      title: 'Time Spent',
      type: 'string',
      description: 'How long did you spend learning this? (e.g., "2 hours", "1 week")',
    }),
    defineField({
      name: 'keyTakeaways',
      title: 'Key Takeaways',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Bullet points of key insights',
    }),
  ],
  orderings: [
    {
      title: 'Date, Newest First',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      category: 'category',
    },
    prepare({ title, date, category }) {
      const categoryEmoji: Record<string, string> = {
        'ai-ml': '🤖',
        'web-dev': '🌐',
        'devops': '☁️',
        'system-design': '🏗️',
        'tools': '🛠️',
        'languages': '💻',
        'other': '📚',
      }
      return {
        title: `${categoryEmoji[category] || '📚'} ${title}`,
        subtitle: date,
      }
    },
  },
})
