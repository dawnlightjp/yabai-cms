
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'footerComponent',
  title: 'Footer Component',
  type: 'object',
  fields: [
    defineField({name: 'description', type: 'text'}),
    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [{type: 'socialLink'}]
    }),
    defineField({
      name: 'legalLinks',
      type: 'array',
      of: [{type: 'legalLink'}]
    }),
  ],
})
