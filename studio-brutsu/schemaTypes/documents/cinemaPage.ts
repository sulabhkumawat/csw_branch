import {defineType, defineField, defineArrayMember} from 'sanity'

export const cinemaPage = defineType({
  name: 'cinemaPage',
  title: 'Cinema / Filmography',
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
        {name: 'backgroundImage', title: 'Background Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({
      name: 'films',
      title: 'Films',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'title', title: 'Film Title', type: 'string'},
            {name: 'year', title: 'Year', type: 'string'},
            {name: 'role', title: 'Role', type: 'string'},
            {name: 'director', title: 'Director', type: 'string'},
            {name: 'genre', title: 'Genre', type: 'string'},
            {name: 'synopsis', title: 'Synopsis', type: 'text'},
            {name: 'poster', title: 'Poster Image', type: 'image', options: {hotspot: true}},
            {name: 'awards', title: 'Awards', type: 'string'},
            {name: 'trailerUrl', title: 'Trailer URL', type: 'url'},
            {
              name: 'status',
              title: 'Status',
              type: 'string',
              options: {list: ['Released', 'Post-Production', 'Pre-Production', 'Announced']},
            },
          ],
          preview: {select: {title: 'title', subtitle: 'year', media: 'poster'}},
        }),
      ],
    }),
    defineField({
      name: 'featuredPerformance',
      title: 'Featured Performance',
      type: 'object',
      fields: [
        {name: 'eyebrow', title: 'Eyebrow', type: 'string'},
        {name: 'headline', title: 'Headline', type: 'string'},
        {name: 'body', title: 'Body', type: 'text'},
        {name: 'filmTitle', title: 'Film Title', type: 'string'},
        {name: 'image', title: 'Image', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'Cinema / Filmography'})},
})
