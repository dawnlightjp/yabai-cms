import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {documentInternationalization} from '@sanity/document-internationalization'

export default defineConfig({
  name: 'default',
  title: 'Yabai CMS',

  projectId: 'pgkebyck',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    documentInternationalization({
      supportedLanguages: [
        {id: 'en', title: 'English'},
        {id: 'ja', title: 'Japanese'},
        {id: 'th', title: 'Thai'},
        {id: 'vi', title: 'Vietnamese'},
        {id: 'zh-CN', title: 'Chinese (Simplified)'},
        {id: 'zh-TW', title: 'Chinese (Traditional)'},
      ],
      schemaTypes: ['article', 'global'],
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
