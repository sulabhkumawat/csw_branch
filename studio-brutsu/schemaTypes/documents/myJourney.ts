import {defineType, defineField, defineArrayMember} from 'sanity'

export const myJourney = defineType({
  name: 'myJourney',
  title: 'My Journey',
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
      name: 'intro',
      title: 'Sacred Arc Intro',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
      ],
    }),
    defineField({
      name: 'milestones',
      title: 'Timeline Milestones',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'year', title: 'Year', type: 'string'},
            {name: 'chapter', title: 'Chapter Label', type: 'string'},
            {name: 'headline', title: 'Headline', type: 'string'},
            {name: 'body', title: 'Body', type: 'text'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
          ],
          preview: {select: {title: 'headline', subtitle: 'year'}},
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
  preview: {select: {}, prepare: () => ({title: 'My Journey'})},
})
