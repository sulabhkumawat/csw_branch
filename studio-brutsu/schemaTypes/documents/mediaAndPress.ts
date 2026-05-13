import {defineType, defineField, defineArrayMember} from 'sanity'

export const mediaAndPress = defineType({
  name: 'mediaAndPress',
  title: 'Media & Press',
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
      ],
    }),
    defineField({
      name: 'featuredInterviews',
      title: 'Featured Interviews',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'publication', title: 'Publication', type: 'string'},
            {name: 'headline', title: 'Headline', type: 'string'},
            {name: 'excerpt', title: 'Excerpt', type: 'text'},
            {name: 'date', title: 'Date', type: 'date'},
            {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
            {name: 'url', title: 'Article URL', type: 'url'},
          ],
          preview: {select: {title: 'headline', subtitle: 'publication', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'magazineCovers',
      title: 'Magazine Covers',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'publication', title: 'Publication Name', type: 'string'},
            {name: 'issue', title: 'Issue / Edition', type: 'string'},
            {name: 'year', title: 'Year', type: 'string'},
            {name: 'cover', title: 'Cover Image', type: 'image', options: {hotspot: true}},
            {name: 'url', title: 'URL', type: 'url'},
          ],
          preview: {select: {title: 'publication', subtitle: 'issue', media: 'cover'}},
        }),
      ],
    }),
    defineField({
      name: 'recentMentions',
      title: 'Recent Mentions',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'publication', title: 'Publication', type: 'string'},
            {name: 'headline', title: 'Headline', type: 'string'},
            {name: 'date', title: 'Date', type: 'date'},
            {name: 'url', title: 'URL', type: 'url'},
          ],
          preview: {select: {title: 'headline', subtitle: 'publication'}},
        }),
      ],
    }),
    defineField({
      name: 'pressKit',
      title: 'Press Kit Downloads',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'label', title: 'Label', type: 'string'},
            {name: 'description', title: 'Description', type: 'string'},
            {name: 'file', title: 'File', type: 'file'},
          ],
          preview: {select: {title: 'label', subtitle: 'description'}},
        }),
      ],
    }),
    defineField({
      name: 'pressContactEmail',
      title: 'Press Contact Email',
      type: 'email',
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'Media & Press'})},
})
