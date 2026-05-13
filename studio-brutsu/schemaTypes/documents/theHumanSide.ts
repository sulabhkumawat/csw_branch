import {defineType, defineField, defineArrayMember} from 'sanity'

export const theHumanSide = defineType({
  name: 'theHumanSide',
  title: 'The Human Side',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'subheadline', title: 'Sub-headline', type: 'text'},
        {name: 'image', title: 'Hero Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text', rows: 8},
        {name: 'image', title: 'Bio Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'roots',
      title: 'Roots Section',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
        {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'rituals',
      title: 'Rituals Mosaic',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'icon', title: 'Icon (Material Symbol name)', type: 'string'},
            {name: 'label', title: 'Label', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
          ],
          preview: {select: {title: 'label'}},
        }),
      ],
    }),
    defineField({
      name: 'closingQuote',
      title: 'Closing Quote',
      type: 'object',
      fields: [
        {name: 'quote', title: 'Quote', type: 'text'},
        {name: 'attribution', title: 'Attribution', type: 'string'},
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'The Human Side'})},
})
