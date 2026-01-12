import { type SchemaTypeDefinition } from 'sanity'
import learningEntry from './schemas/learningEntry'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [learningEntry],
}
