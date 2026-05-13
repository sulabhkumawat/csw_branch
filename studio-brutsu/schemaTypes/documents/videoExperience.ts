import {defineType, defineField, defineArrayMember} from 'sanity'

export const videoExperience = defineType({
  name: 'videoExperience',
  title: 'Video Experience',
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
      name: 'featuredVideo',
      title: 'Featured Video',
      type: 'object',
      fields: [
        {name: 'title', title: 'Title', type: 'string'},
        {name: 'description', title: 'Description', type: 'text'},
        {name: 'youtubeUrl', title: 'YouTube URL', type: 'url'},
        {name: 'thumbnail', title: 'Thumbnail', type: 'image', options: {hotspot: true}},
        {name: 'duration', title: 'Duration', type: 'string'},
      ],
    }),
    defineField({
      name: 'campaigns',
      title: 'Video Campaigns',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            {name: 'category', title: 'Category', type: 'string'},
            {name: 'title', title: 'Title', type: 'string'},
            {name: 'description', title: 'Description', type: 'text'},
            {name: 'youtubeUrl', title: 'YouTube URL', type: 'url'},
            {name: 'thumbnail', title: 'Thumbnail', type: 'image', options: {hotspot: true}},
            {name: 'views', title: 'View Count (display string)', type: 'string'},
            {name: 'year', title: 'Year', type: 'string'},
          ],
          preview: {select: {title: 'title', subtitle: 'category', media: 'thumbnail'}},
        }),
      ],
    }),
    defineField({
      name: 'btsImages',
      title: 'Behind the Scenes Images',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [{name: 'alt', title: 'Alt Text', type: 'string'}],
        }),
      ],
    }),
    defineField({
      name: 'interviewHighlight',
      title: 'Interview Highlight',
      type: 'object',
      fields: [
        {name: 'publication', title: 'Publication', type: 'string'},
        {name: 'quote', title: 'Quote', type: 'text'},
        {name: 'videoUrl', title: 'Video URL', type: 'url'},
        {name: 'thumbnail', title: 'Thumbnail', type: 'image', options: {hotspot: true}},
      ],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {select: {}, prepare: () => ({title: 'Video Experience'})},
})
