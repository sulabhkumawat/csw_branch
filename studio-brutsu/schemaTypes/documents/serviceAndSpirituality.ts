import {defineType, defineField, defineArrayMember} from 'sanity'

export const serviceAndSpirituality = defineType({
  name: 'serviceAndSpirituality',
  title: 'Service & Spirituality',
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
      name: 'philosophy',
      title: 'Philosophy Section',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
        {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'pillars',
      title: 'Service Pillars',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'number', title: 'Number (e.g. 01)', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
          ],
          preview: {select: {title: 'title', subtitle: 'number'}},
        }),
      ],
    }),
    defineField({
      name: 'compassion',
      title: 'Compassion Section',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
        {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'cta',
      title: 'Call to Action',
      type: 'object',
      fields: [
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
        {name: 'ctaLabel', title: 'Button Label', type: 'string'},
        {name: 'ctaHref', title: 'Button Link', type: 'string'},
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'Service & Spirituality'})},
})
