import { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'contactEmail',
      type: 'text',
    },
    {
      name: 'contactPhone',
      type: 'text',
      admin: {
        description: 'Company main phone number (e.g. +1 555-123-4567)',
      },
    },
    {
      name: 'contactAddress',
      type: 'text',
      admin: {
        description: 'Company physical address',
      },
    },
    {
      name: 'businessHours',
      type: 'text',
      admin: {
        description: 'Business hours (e.g. Mon-Fri: 8:00 AM - 6:00 PM)',
      },
    },
    {
      name: 'emergencyPhone',
      type: 'text',
      admin: {
        description: '24/7 emergency hotline number',
      },
    },
  ],
}
