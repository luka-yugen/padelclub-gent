import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Something a court has, such as floodlights or a roof. The other side of the many-to-many with the
// courts: the link is stored on each court, and `courts` below reads it back.
export const Features: CollectionConfig = {
  slug: 'features',
  labels: { singular: 'Feature', plural: 'Features' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea', admin: { description: 'One or two sentences: why a player would want it.' } },
    { name: 'courts', type: 'join', collection: 'clinics', on: 'features' },
  ],
}
