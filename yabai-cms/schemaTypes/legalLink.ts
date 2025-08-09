
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'legalLink',
  title: 'Legal Link',
  type: 'object',
  fields: [
    defineField({name: 'text', type: 'string'}),
    defineField({name: 'url', type: 'url'}),
  ],
})
