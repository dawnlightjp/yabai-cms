import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'site',
  title: 'Site',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Site Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'siteId',
      title: 'Site ID',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'url',
        title: 'URL',
        type: 'url',
        validation: (Rule) => Rule.required(),
    }),
    defineField({
        name: 'logo',
        title: 'Logo',
        type: 'image',
    }),
  ],
})
