import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug, preventDependentDeletion } from '../lib/modelIntegrity'
import { slug } from './fields'

// One padel court of the club. Its bookable hours are in Time Slots. The slug stays 'clinics' (the
// starter's name), so the database needs no new table; /admin and the site call it a court.
export const Clinics: CollectionConfig = {
  slug: 'clinics',
  labels: { singular: 'Court', plural: 'Courts' },
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  hooks: {
    beforeChange: [checkUniqueSlug],
    beforeDelete: [
      preventDependentDeletion(
        'timeSlots',
        'clinic',
        'This court still has time slots. Open Time Slots and move each one to another court or delete it (move or delete a slot\'s bookings first). Then delete the court.',
      ),
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    {
      name: 'setting',
      label: 'Indoor or outdoor',
      type: 'select',
      required: true,
      defaultValue: 'indoor',
      options: [
        { label: 'Indoor', value: 'indoor' },
        { label: 'Outdoor', value: 'outdoor' },
      ],
    },
    {
      name: 'pricePerHour',
      label: 'Price per hour (EUR)',
      type: 'number',
      min: 0,
      admin: { description: 'For the whole court, up to four players.' },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Two or three sentences: what kind of court it is and what a player notices.',
      },
    },
    // Add new clinic fields here, above the time slots list, so they also show above it in /admin.
    // Many-to-many: a court has several features, and a feature is on several courts. Stored here, once;
    // each feature reads its courts back with a join (src/collections/Features.ts).
    { name: 'features', type: 'relationship', relationTo: 'features', hasMany: true },

    // The reverse side (a join) of the one-to-many: one court has many time slots. The link is stored
    // once, in each time slot's "clinic" field.
    {
      name: 'timeSlots',
      type: 'join',
      collection: 'timeSlots',
      on: 'clinic',
    },
  ],
}
