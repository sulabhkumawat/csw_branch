import {defineType, defineField, defineArrayMember} from 'sanity'

export const vcCineCreations = defineType({
  name: 'vcCineCreations',
  title: 'VC Cine Creations',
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
      title: 'Studio Philosophy',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
      ],
    }),
    defineField({
      name: 'portfolio',
      title: 'Portfolio Projects',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'category', title: 'Category', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'year', title: 'Year', type: 'string'},
            {name: 'role', title: 'Role', type: 'string'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
          ],
          preview: {select: {title: 'title', subtitle: 'category'}},
        }),
      ],
    }),
    defineField({
      name: 'process',
      title: 'Production Process Steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'step', title: 'Step Number', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
          ],
          preview: {select: {title: 'title', subtitle: 'step'}},
        }),
      ],
    }),
    defineField({
      name: 'submissionCTA',
      title: 'Submission CTA',
      type: 'object',
      fields: [
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
        {name: 'email', title: 'Submission Email', type: 'email'},
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'VC Cine Creations'})},
})
