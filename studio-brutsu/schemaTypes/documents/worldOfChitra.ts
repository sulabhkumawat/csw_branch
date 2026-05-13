import {defineType, defineField, defineArrayMember} from 'sanity'

export const worldOfChitra = defineType({
  name: 'worldOfChitra',
  title: 'World of Chitra',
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
      name: 'ventures',
      title: 'Ventures',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'name', title: 'Venture Name', type: 'string'},
            {name: 'tagline', title: 'Tagline', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'category', title: 'Category', type: 'string'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
            {name: 'url', title: 'Website URL', type: 'url'},
            {name: 'ctaLabel', title: 'CTA Label', type: 'string', initialValue: 'Explore'},
          ],
          preview: {select: {title: 'name', subtitle: 'tagline', media: 'image'}},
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
  preview: {select: {}, prepare: () => ({title: 'World of Chitra'})},
})
